// Firebase configuration with fallback for GitHub Pages demo mode
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Default demo configuration or read from Vite environment variables (VITE_FIREBASE_...)
const defaultEnvConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || '',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || '',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || '',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || '',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '',
};

// Also check if user entered custom config in browser localStorage
const storedCustomConfig = (() => {
  try {
    const raw = localStorage.getItem('resumecraft_custom_firebase_config');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
})();

export const activeFirebaseConfig = storedCustomConfig || defaultEnvConfig;

export const isFirebaseConfigured = Boolean(
  activeFirebaseConfig.apiKey &&
  activeFirebaseConfig.projectId
);

let app = null;
let auth = null;
let db = null;

if (isFirebaseConfigured) {
  try {
    app = getApps().length === 0 ? initializeApp(activeFirebaseConfig) : getApp();
    auth = getAuth(app);
    db = getFirestore(app);
  } catch (error) {
    console.warn('Firebase initialization warning:', error);
  }
}

export { app, auth, db };

export function saveCustomFirebaseConfig(config) {
  try {
    if (config) {
      localStorage.setItem('resumecraft_custom_firebase_config', JSON.stringify(config));
    } else {
      localStorage.removeItem('resumecraft_custom_firebase_config');
    }
    window.location.reload();
  } catch (err) {
    console.error('Failed to save Firebase config:', err);
  }
}
