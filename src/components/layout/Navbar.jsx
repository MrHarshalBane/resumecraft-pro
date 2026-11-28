import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { loadSampleData, clearAllData, loadEntireResume } from '../../redux/resumeSlice';
import { useAuth } from '../../context/AuthContext';
import {
  FileText,
  Sparkles,
  RotateCcw,
  Cloud,
  Download,
  User,
  Settings,
  CheckCircle2,
  AlertCircle,
  Upload,
} from 'lucide-react';
import { GithubIcon } from '../icons/SocialIcons';

export default function Navbar({ onOpenAuth, onOpenSettings, onDownloadPdf }) {
  const dispatch = useDispatch();
  const resume = useSelector((state) => state.resume);
  const { currentUser, isDemoMode, syncStatus, saveResumeToCloud, loadResumeFromCloud } = useAuth();
  const [cloudMsg, setCloudMsg] = useState('');

  const handleFillSample = () => {
    if (window.confirm('Replace current fields with comprehensive sample resume data?')) {
      dispatch(loadSampleData());
    }
  };

  const handleClear = () => {
    if (window.confirm('Are you sure you want to start a blank resume?')) {
      dispatch(clearAllData());
    }
  };

  const handleCloudSave = async () => {
    if (!currentUser) {
      onOpenAuth();
      return;
    }
    try {
      await saveResumeToCloud(resume, `${resume.contact.firstName || 'User'}'s Resume`);
      setCloudMsg('Saved to cloud!');
      setTimeout(() => setCloudMsg(''), 3000);
    } catch (err) {
      alert('Failed to save to cloud: ' + err.message);
    }
  };

  const handleCloudLoad = async () => {
    if (!currentUser) {
      onOpenAuth();
      return;
    }
    try {
      const data = await loadResumeFromCloud();
      if (data) {
        dispatch(loadEntireResume(data));
        setCloudMsg('Cloud resume loaded!');
        setTimeout(() => setCloudMsg(''), 3000);
      } else {
        alert('No saved cloud resume found for this account.');
      }
    } catch (err) {
      alert('Failed to load cloud resume: ' + err.message);
    }
  };

  // Export JSON backup
  const handleExportJson = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(resume, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `${resume.contact.firstName || 'Resume'}_data.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Import JSON backup
  const handleImportJson = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target.result);
        if (parsed.contact && parsed.skin) {
          dispatch(loadEntireResume(parsed));
          alert('Resume JSON imported successfully!');
        } else {
          alert('Invalid resume JSON format.');
        }
      } catch {
        alert('Failed to parse JSON file.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-2xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-base sm:text-lg text-slate-900 tracking-tight">
                ResumeCraft <span className="text-blue-600">Pro</span>
              </span>
              <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                Redux + Context + Firebase
              </span>
            </div>
            <p className="text-[11px] text-slate-500 hidden md:block">
              Code360 Unified Resume Builder • 5 Skins • Live PDF Export
            </p>
          </div>
        </div>

        {/* Center / Cloud Sync Banner */}
        {cloudMsg && (
          <div className="hidden lg:flex items-center gap-1.5 text-xs text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 animate-fade-in">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{cloudMsg}</span>
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Fill Sample Data */}
          <button
            onClick={handleFillSample}
            title="Populate all fields with comprehensive demo data"
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Sample Data</span>
          </button>

          {/* Clear */}
          <button
            onClick={handleClear}
            title="Clear all fields"
            className="hidden md:flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Clear</span>
          </button>

          {/* Cloud Save Button */}
          <button
            onClick={handleCloudSave}
            title={currentUser ? 'Save resume to Firebase' : 'Sign in to save to Cloud'}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-blue-50 hover:text-blue-700 hover:border-blue-300 border border-slate-200 rounded-lg transition"
          >
            <Cloud className={`w-3.5 h-3.5 ${syncStatus === 'saving' ? 'animate-bounce text-blue-600' : ''}`} />
            <span className="hidden sm:inline">Save Cloud</span>
          </button>

          {/* Cloud Load Button (if user logged in) */}
          {currentUser && (
            <button
              onClick={handleCloudLoad}
              title="Load saved resume from Cloud"
              className="hidden lg:flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-blue-700 rounded-lg transition"
            >
              <span>Load Cloud</span>
            </button>
          )}

          {/* PDF Download Primary Button */}
          <button
            onClick={onDownloadPdf}
            className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm shadow-blue-500/20 transition"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export PDF</span>
          </button>

          {/* Auth Button */}
          <button
            onClick={onOpenAuth}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:text-slate-900 border border-slate-200 rounded-lg hover:bg-slate-50 transition"
          >
            <User className="w-3.5 h-3.5 text-slate-500" />
            <span className="hidden sm:inline">
              {currentUser ? (currentUser.displayName || currentUser.email.split('@')[0]) : 'Sign In'}
            </span>
          </button>

          {/* Firebase Settings */}
          <button
            onClick={onOpenSettings}
            title="Firebase Config & Backup Tools"
            className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
