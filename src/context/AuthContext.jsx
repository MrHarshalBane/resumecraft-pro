import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  auth,
  db,
  isFirebaseConfigured,
} from '../firebase/config';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup,
} from 'firebase/auth';
import {
  doc,
  setDoc,
  getDoc,
  collection,
  getDocs,
  serverTimestamp,
} from 'firebase/firestore';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isDemoMode, setIsDemoMode] = useState(!isFirebaseConfigured);
  const [syncStatus, setSyncStatus] = useState('idle'); // 'idle' | 'saving' | 'saved' | 'error'

  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      // Offline/Demo mode: check if local demo user exists
      const localUser = localStorage.getItem('resumecraft_demo_user');
      if (localUser) {
        try {
          setCurrentUser(JSON.parse(localUser));
        } catch {
          setCurrentUser(null);
        }
      }
      setIsDemoMode(true);
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setIsDemoMode(false);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  // Sign up
  const signup = async (email, password, displayName = '') => {
    if (isDemoMode || !auth) {
      const mockUser = {
        uid: 'demo-' + Date.now(),
        email,
        displayName: displayName || email.split('@')[0],
        isDemo: true,
      };
      localStorage.setItem('resumecraft_demo_user', JSON.stringify(mockUser));
      setCurrentUser(mockUser);
      return mockUser;
    }
    const res = await createUserWithEmailAndPassword(auth, email, password);
    return res.user;
  };

  // Login
  const login = async (email, password) => {
    if (isDemoMode || !auth) {
      const mockUser = {
        uid: 'demo-user',
        email,
        displayName: email.split('@')[0],
        isDemo: true,
      };
      localStorage.setItem('resumecraft_demo_user', JSON.stringify(mockUser));
      setCurrentUser(mockUser);
      return mockUser;
    }
    const res = await signInWithEmailAndPassword(auth, email, password);
    return res.user;
  };

  // Google Sign In
  const loginWithGoogle = async () => {
    if (isDemoMode || !auth) {
      const mockUser = {
        uid: 'demo-google-user',
        email: 'alex.google@example.com',
        displayName: 'Google Demo User',
        isDemo: true,
      };
      localStorage.setItem('resumecraft_demo_user', JSON.stringify(mockUser));
      setCurrentUser(mockUser);
      return mockUser;
    }
    const provider = new GoogleAuthProvider();
    const res = await signInWithPopup(auth, provider);
    return res.user;
  };

  // Logout
  const logout = async () => {
    if (isDemoMode || !auth) {
      localStorage.removeItem('resumecraft_demo_user');
      setCurrentUser(null);
      return;
    }
    await signOut(auth);
  };

  // Save resume to Cloud / Firestore or LocalStorage
  const saveResumeToCloud = async (resumeData, resumeTitle = 'My Resume') => {
    if (!currentUser) throw new Error('Please sign in to save your resume.');

    setSyncStatus('saving');
    try {
      if (isDemoMode || !db) {
        // Fallback to local user storage
        const savedKey = `resumes_${currentUser.uid}`;
        const existingRaw = localStorage.getItem(savedKey);
        const existing = existingRaw ? JSON.parse(existingRaw) : [];
        const updatedList = [
          {
            id: 'resume-' + Date.now(),
            title: resumeTitle,
            updatedAt: new Date().toISOString(),
            data: resumeData,
          },
          ...existing.filter((r) => r.title !== resumeTitle),
        ];
        localStorage.setItem(savedKey, JSON.stringify(updatedList));
        setSyncStatus('saved');
        setTimeout(() => setSyncStatus('idle'), 3000);
        return true;
      }

      // Firestore persistence
      const resumeDocRef = doc(db, 'users', currentUser.uid, 'resumes', 'activeResume');
      await setDoc(
        resumeDocRef,
        {
          title: resumeTitle,
          updatedAt: serverTimestamp(),
          data: resumeData,
        },
        { merge: true }
      );

      setSyncStatus('saved');
      setTimeout(() => setSyncStatus('idle'), 3000);
      return true;
    } catch (err) {
      console.error('Save to cloud failed:', err);
      setSyncStatus('error');
      setTimeout(() => setSyncStatus('idle'), 3000);
      throw err;
    }
  };

  // Load active resume from Cloud
  const loadResumeFromCloud = async () => {
    if (!currentUser) return null;

    try {
      if (isDemoMode || !db) {
        const savedKey = `resumes_${currentUser.uid}`;
        const existingRaw = localStorage.getItem(savedKey);
        if (existingRaw) {
          const list = JSON.parse(existingRaw);
          return list[0]?.data || null;
        }
        return null;
      }

      const resumeDocRef = doc(db, 'users', currentUser.uid, 'resumes', 'activeResume');
      const snap = await getDoc(resumeDocRef);
      if (snap.exists()) {
        return snap.data()?.data || null;
      }
      return null;
    } catch (err) {
      console.error('Load resume from cloud failed:', err);
      return null;
    }
  };

  const value = {
    currentUser,
    isDemoMode,
    isFirebaseConfigured,
    syncStatus,
    signup,
    login,
    loginWithGoogle,
    logout,
    saveResumeToCloud,
    loadResumeFromCloud,
  };

  return <AuthContext.Provider value={value}>{!loading && children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
