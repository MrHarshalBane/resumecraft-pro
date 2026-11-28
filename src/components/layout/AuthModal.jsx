import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { activeFirebaseConfig, saveCustomFirebaseConfig, isFirebaseConfigured } from '../../firebase/config';
import { X, Lock, Mail, User, Key, Database, Check, AlertCircle, LogOut } from 'lucide-react';

export default function AuthModal({ isOpen, onClose, initialTab = 'auth' }) {
  const { currentUser, isDemoMode, signup, login, loginWithGoogle, logout } = useAuth();
  const [tab, setTab] = useState(initialTab); // 'auth' | 'firebase'
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'signup'

  // Form states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Firebase config input states
  const [apiKey, setApiKey] = useState(activeFirebaseConfig.apiKey || '');
  const [projectId, setProjectId] = useState(activeFirebaseConfig.projectId || '');
  const [authDomain, setAuthDomain] = useState(activeFirebaseConfig.authDomain || '');
  const [storageBucket, setStorageBucket] = useState(activeFirebaseConfig.storageBucket || '');
  const [appId, setAppId] = useState(activeFirebaseConfig.appId || '');

  if (!isOpen) return null;

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (authMode === 'signup') {
        await signup(email, password, displayName);
      } else {
        await login(email, password);
      }
      onClose();
    } catch (err) {
      setError(err.message || 'Authentication error');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setError('');
    setLoading(true);
    try {
      await loginWithGoogle();
      onClose();
    } catch (err) {
      setError(err.message || 'Google sign-in error');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveFirebaseConfig = (e) => {
    e.preventDefault();
    if (!apiKey || !projectId) {
      setError('API Key and Project ID are required.');
      return;
    }
    saveCustomFirebaseConfig({
      apiKey,
      projectId,
      authDomain: authDomain || `${projectId}.firebaseapp.com`,
      storageBucket: storageBucket || `${projectId}.appspot.com`,
      appId,
    });
  };

  const handleResetFirebaseConfig = () => {
    saveCustomFirebaseConfig(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden border border-slate-100 animate-in fade-in zoom-in-95 duration-150">
        {/* Header Tabs */}
        <div className="flex border-b border-slate-200 bg-slate-50">
          <button
            onClick={() => { setTab('auth'); setError(''); }}
            className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider text-center transition ${
              tab === 'auth'
                ? 'bg-white text-blue-600 border-b-2 border-blue-600'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            {currentUser ? 'User Account' : (authMode === 'login' ? 'Sign In' : 'Register')}
          </button>
          <button
            onClick={() => { setTab('firebase'); setError(''); }}
            className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider text-center transition ${
              tab === 'firebase'
                ? 'bg-white text-blue-600 border-b-2 border-blue-600'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Firebase Config
          </button>
          <button
            onClick={onClose}
            className="p-3 text-slate-400 hover:text-slate-700 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6">
          {error && (
            <div className="mb-4 p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-lg flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {tab === 'auth' ? (
            currentUser ? (
              /* Already Logged In */
              <div className="text-center space-y-4 py-2">
                <div className="w-14 h-14 rounded-full bg-blue-100 text-blue-600 mx-auto flex items-center justify-center font-bold text-xl">
                  {currentUser.displayName ? currentUser.displayName[0].toUpperCase() : 'U'}
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-base">{currentUser.displayName || 'Authenticated User'}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">{currentUser.email}</p>
                  <div className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 bg-emerald-50 text-emerald-700 text-[11px] font-semibold rounded-full border border-emerald-200">
                    <Check className="w-3 h-3" />
                    <span>{isDemoMode ? 'Local Demo Account Active' : 'Connected to Firebase Cloud'}</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex gap-2">
                  <button
                    onClick={async () => {
                      await logout();
                      onClose();
                    }}
                    className="w-full flex items-center justify-center gap-2 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    Sign Out
                  </button>
                </div>
              </div>
            ) : (
              /* Auth Form: Sign In / Register */
              <div>
                <div className="text-center mb-5">
                  <h3 className="font-bold text-slate-900 text-lg">
                    {authMode === 'login' ? 'Sign in to ResumeCraft' : 'Create an Account'}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    {isDemoMode
                      ? 'Demo mode active: You can test login/registration without live Firebase keys!'
                      : 'Sync your resumes with Cloud Firestore and access them anytime.'}
                  </p>
                </div>

                <form onSubmit={handleAuthSubmit} className="space-y-3">
                  {authMode === 'signup' && (
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Your Name</label>
                      <div className="relative">
                        <User className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                        <input
                          type="text"
                          required
                          value={displayName}
                          onChange={(e) => setDisplayName(e.target.value)}
                          placeholder="e.g. Alex Morgan"
                          className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        />
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address</label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Password</label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                      <input
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold shadow-sm transition mt-2"
                  >
                    {loading ? 'Processing...' : (authMode === 'login' ? 'Sign In' : 'Create Account')}
                  </button>
                </form>

                {/* Google Sign In */}
                <div className="mt-4 pt-4 border-t border-slate-200">
                  <button
                    onClick={handleGoogleSignIn}
                    disabled={loading}
                    className="w-full py-2 bg-slate-50 hover:bg-slate-100 border border-slate-300 text-slate-700 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24">
                      <path
                        fill="#4285F4"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                      />
                    </svg>
                    Continue with Google
                  </button>
                </div>

                <div className="mt-4 text-center">
                  <button
                    type="button"
                    onClick={() => setAuthMode(authMode === 'login' ? 'signup' : 'login')}
                    className="text-xs text-blue-600 hover:text-blue-800 font-semibold"
                  >
                    {authMode === 'login'
                      ? "Don't have an account? Sign up"
                      : 'Already have an account? Sign in'}
                  </button>
                </div>
              </div>
            )
          ) : (
            /* Firebase Configuration Tab */
            <div>
              <div className="text-center mb-4">
                <Database className="w-8 h-8 text-blue-600 mx-auto mb-1.5" />
                <h3 className="font-bold text-slate-900 text-sm">Firebase Cloud Settings</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Connect your personal Firebase project for production sync or keep local storage.
                </p>
              </div>

              <div className="mb-3 p-2.5 rounded-lg text-[11px] bg-slate-50 border border-slate-200">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-slate-700">Firebase Status:</span>
                  <span className={`font-bold ${isFirebaseConfigured ? 'text-emerald-600' : 'text-amber-600'}`}>
                    {isFirebaseConfigured ? 'Connected' : 'Offline / Demo Mode'}
                  </span>
                </div>
              </div>

              <form onSubmit={handleSaveFirebaseConfig} className="space-y-2.5 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700 mb-0.5">API Key *</label>
                  <input
                    type="text"
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    placeholder="AIzaSy..."
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded focus:ring-1 focus:ring-blue-500 font-mono text-xs"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-0.5">Project ID *</label>
                  <input
                    type="text"
                    value={projectId}
                    onChange={(e) => setProjectId(e.target.value)}
                    placeholder="my-resume-project"
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded focus:ring-1 focus:ring-blue-500 font-mono text-xs"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-0.5">Auth Domain</label>
                  <input
                    type="text"
                    value={authDomain}
                    onChange={(e) => setAuthDomain(e.target.value)}
                    placeholder="my-resume-project.firebaseapp.com"
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded focus:ring-1 focus:ring-blue-500 font-mono text-xs"
                  />
                </div>

                <div className="pt-2 flex gap-2">
                  <button
                    type="submit"
                    className="flex-1 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded text-xs transition"
                  >
                    Save & Reload
                  </button>
                  <button
                    type="button"
                    onClick={handleResetFirebaseConfig}
                    className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded text-xs transition"
                  >
                    Reset
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
