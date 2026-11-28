import React, { useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import Skin1Modern from '../skins/Skin1Modern';
import Skin2Classic from '../skins/Skin2Classic';
import Skin3Minimal from '../skins/Skin3Minimal';
import Skin4Creative from '../skins/Skin4Creative';
import Skin5Corporate from '../skins/Skin5Corporate';
import { Download, Printer, ZoomIn, ZoomOut, RotateCcw, FileText, CheckCircle2 } from 'lucide-react';

export default function ResumePreview({ exportRef }) {
  const resume = useSelector((state) => state.resume);
  const [zoom, setZoom] = useState(1);
  const [isExporting, setIsExporting] = useState(false);

  const renderSkin = () => {
    switch (resume.skin) {
      case 'skin2':
        return <Skin2Classic data={resume} />;
      case 'skin3':
        return <Skin3Minimal data={resume} />;
      case 'skin4':
        return <Skin4Creative data={resume} />;
      case 'skin5':
        return <Skin5Corporate data={resume} />;
      case 'skin1':
      default:
        return <Skin1Modern data={resume} />;
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex flex-col h-full">
      {/* Preview Toolbar */}
      <div className="no-print bg-white border-b border-slate-200 px-4 py-2.5 flex items-center justify-between text-xs sticky top-16 z-30 shadow-2xs">
        <div className="flex items-center gap-2">
          <span className="font-bold text-slate-700 flex items-center gap-1.5">
            <FileText className="w-3.5 h-3.5 text-blue-600" />
            Live Preview
          </span>
          <span className="text-slate-400">|</span>
          <span className="text-slate-500 font-mono">
            {resume.skin.toUpperCase()} • {resume.fontFamily}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Zoom Controls */}
          <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-0.5">
            <button
              onClick={() => setZoom((prev) => Math.max(0.6, prev - 0.1))}
              title="Zoom Out"
              className="p-1 hover:bg-white rounded text-slate-600"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="px-1 font-mono text-[11px] text-slate-600 min-w-[36px] text-center">
              {Math.round(zoom * 100)}%
            </span>
            <button
              onClick={() => setZoom((prev) => Math.min(1.4, prev + 0.1))}
              title="Zoom In"
              className="p-1 hover:bg-white rounded text-slate-600"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setZoom(1)}
              title="Reset Zoom"
              className="p-1 hover:bg-white rounded text-slate-600"
            >
              <RotateCcw className="w-3 h-3" />
            </button>
          </div>

          {/* Quick Print Button */}
          <button
            onClick={handlePrint}
            title="Browser Print / Save to PDF"
            className="flex items-center gap-1 px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-lg transition"
          >
            <Printer className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Print</span>
          </button>
        </div>
      </div>

      {/* Resume Container */}
      <div className="flex-1 p-4 md:p-6 overflow-auto bg-slate-200/70 flex justify-center items-start">
        <div
          ref={exportRef}
          id="resume-export-target"
          style={{
            transform: `scale(${zoom})`,
            transformOrigin: 'top center',
            fontFamily: resume.fontFamily || 'Inter',
            transition: 'transform 0.15s ease',
          }}
          className="w-full max-w-[850px]"
        >
          {renderSkin()}
        </div>
      </div>
    </div>
  );
}
