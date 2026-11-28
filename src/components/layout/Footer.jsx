import React from 'react';
import { ExternalLink, Code2, Heart } from 'lucide-react';
import { GithubIcon } from '../icons/SocialIcons';

export default function Footer() {
  return (
    <footer className="no-print bg-white border-t border-slate-200 mt-12 py-8 text-xs text-slate-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Code2 className="w-4 h-4 text-blue-600" />
          <span className="font-semibold text-slate-700">ResumeCraft Pro</span>
          <span>• Combined Code360 Resume Maker</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 text-slate-600">
          <a
            href="https://www.naukri.com/code360/web-development/resume-maker-2_10140585"
            target="_blank"
            rel="noreferrer"
            className="hover:text-blue-600 flex items-center gap-1 transition"
          >
            <span>Resume Maker 2 (Redux)</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <span className="text-slate-300">|</span>
          <a
            href="https://www.naukri.com/code360/web-development/resume-maker-react-firebase-context_9872453"
            target="_blank"
            rel="noreferrer"
            className="hover:text-blue-600 flex items-center gap-1 transition"
          >
            <span>Resume Maker (Context)</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        <div className="flex items-center gap-1 text-slate-400">
          <span>Ready for GitHub Pages</span>
        </div>
      </div>
    </footer>
  );
}
