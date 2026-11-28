import React from 'react';
import { Palette, User, GraduationCap, Briefcase, FolderGit2, Award, Eye } from 'lucide-react';

export const STEPS = [
  { id: 'templates', label: '1. Skin & Theme', icon: Palette },
  { id: 'contact', label: '2. Contact Info', icon: User },
  { id: 'education', label: '3. Education', icon: GraduationCap },
  { id: 'experience', label: '4. Experience', icon: Briefcase },
  { id: 'projects', label: '5. Projects', icon: FolderGit2 },
  { id: 'skills', label: '6. Skills & Certs', icon: Award },
  { id: 'preview', label: '7. Finalize & Export', icon: Eye },
];

export default function StepNavigation({ activeStep, setActiveStep }) {
  return (
    <div className="bg-white border-b border-slate-200 px-4 py-2 overflow-x-auto no-scrollbar">
      <div className="max-w-7xl mx-auto flex items-center justify-start md:justify-center gap-1 sm:gap-2 min-w-max">
        {STEPS.map((step) => {
          const Icon = step.icon;
          const isActive = activeStep === step.id;
          return (
            <button
              key={step.id}
              onClick={() => setActiveStep(step.id)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold transition ${
                isActive
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
              <span>{step.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
