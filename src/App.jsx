import React, { useState, useRef } from 'react';
import { useSelector } from 'react-redux';
import Navbar from './components/layout/Navbar';
import StepNavigation, { STEPS } from './components/layout/StepNavigation';
import SkinSelector from './components/layout/SkinSelector';
import ContactForm from './components/forms/ContactForm';
import EducationForm from './components/forms/EducationForm';
import ExperienceForm from './components/forms/ExperienceForm';
import ProjectsForm from './components/forms/ProjectsForm';
import SkillsForm from './components/forms/SkillsForm';
import ResumePreview from './components/layout/ResumePreview';
import AuthModal from './components/layout/AuthModal';
import Footer from './components/layout/Footer';
import html2pdf from 'html2pdf.js';
import { ArrowLeft, ArrowRight, Download, Eye, Edit3, CheckCircle2 } from 'lucide-react';

export default function App() {
  const [activeStep, setActiveStep] = useState('templates');
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalTab, setAuthModalTab] = useState('auth');
  const [mobileView, setMobileView] = useState('edit'); // 'edit' | 'preview'
  const [isExporting, setIsExporting] = useState(false);

  const resume = useSelector((state) => state.resume);
  const exportRef = useRef(null);

  // Find step indices for next/previous navigation
  const currentIndex = STEPS.findIndex((s) => s.id === activeStep);
  const prevStep = currentIndex > 0 ? STEPS[currentIndex - 1].id : null;
  const nextStep = currentIndex < STEPS.length - 1 ? STEPS[currentIndex + 1].id : null;

  // High quality PDF Export Handler
  const handleDownloadPdf = () => {
    const element = document.getElementById('resume-export-target');
    if (!element) return;

    setIsExporting(true);

    const firstName = resume.contact.firstName || 'Resume';
    const lastName = resume.contact.lastName || '';
    const filename = `${firstName}_${lastName}_Resume.pdf`.replace(/\s+/g, '_');

    const opt = {
      margin: 0,
      filename: filename,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: {
        scale: 2,
        useCORS: true,
        letterRendering: true,
        logging: false,
      },
      jsPDF: {
        unit: 'mm',
        format: 'a4',
        orientation: 'portrait',
      },
    };

    html2pdf()
      .set(opt)
      .from(element)
      .save()
      .then(() => {
        setIsExporting(false);
      })
      .catch((err) => {
        console.error('PDF export error:', err);
        setIsExporting(false);
        // Fallback to browser print dialog
        window.print();
      });
  };

  const renderActiveStepForm = () => {
    switch (activeStep) {
      case 'templates':
        return <SkinSelector />;
      case 'contact':
        return <ContactForm />;
      case 'education':
        return <EducationForm />;
      case 'experience':
        return <ExperienceForm />;
      case 'projects':
        return <ProjectsForm />;
      case 'skills':
        return <SkillsForm />;
      case 'preview':
        return (
          <div className="space-y-6">
            <div className="border-b border-slate-200 pb-3">
              <h2 className="text-lg font-bold text-slate-800">Finalize & Export</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Review your resume, adjust formatting, and export as PDF or print.
              </p>
            </div>

            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
              <div>
                <h4 className="text-sm font-bold text-emerald-900">Your resume is ready!</h4>
                <p className="text-xs text-emerald-700 mt-0.5">
                  All sections are populated. Check the live preview on the right or download directly.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleDownloadPdf}
                disabled={isExporting}
                className="flex-1 py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-sm transition"
              >
                <Download className="w-4 h-4" />
                <span>{isExporting ? 'Generating PDF...' : 'Download PDF Document'}</span>
              </button>

              <button
                onClick={() => window.print()}
                className="py-3 px-4 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 rounded-xl font-semibold text-sm transition"
              >
                Browser Print (A4)
              </button>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
              <h4 className="text-xs font-bold uppercase text-slate-700">Quick Tips for Best Results:</h4>
              <ul className="text-xs text-slate-600 space-y-1 list-disc pl-4">
                <li>Choose <strong>Skin 2</strong> if applying through strict automated corporate ATS portals.</li>
                <li>Choose <strong>Skin 1</strong> or <strong>Skin 4</strong> for technology, startups, and product roles.</li>
                <li>Use bullet points starting with strong action verbs (Architected, Engineered, Optimized).</li>
              </ul>
            </div>
          </div>
        );
      default:
        return <SkinSelector />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-100">
      {/* Top Navbar */}
      <Navbar
        onOpenAuth={() => {
          setAuthModalTab('auth');
          setAuthModalOpen(true);
        }}
        onOpenSettings={() => {
          setAuthModalTab('firebase');
          setAuthModalOpen(true);
        }}
        onDownloadPdf={handleDownloadPdf}
      />

      {/* Step Wizard Bar */}
      <StepNavigation activeStep={activeStep} setActiveStep={setActiveStep} />

      {/* Mobile Toggle Bar */}
      <div className="lg:hidden no-print bg-white border-b border-slate-200 p-2 flex justify-center gap-2">
        <button
          onClick={() => setMobileView('edit')}
          className={`flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-bold transition ${
            mobileView === 'edit'
              ? 'bg-blue-600 text-white'
              : 'bg-slate-100 text-slate-600'
          }`}
        >
          <Edit3 className="w-3.5 h-3.5" />
          <span>Editor Form</span>
        </button>
        <button
          onClick={() => setMobileView('preview')}
          className={`flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-bold transition ${
            mobileView === 'preview'
              ? 'bg-blue-600 text-white'
              : 'bg-slate-100 text-slate-600'
          }`}
        >
          <Eye className="w-3.5 h-3.5" />
          <span>Live Preview</span>
        </button>
      </div>

      {/* Main Workspace Split Screen */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Form Editor */}
          <div
            className={`lg:col-span-5 bg-white rounded-2xl shadow-sm border border-slate-200/80 p-6 flex flex-col justify-between min-h-[620px] ${
              mobileView === 'preview' ? 'hidden lg:flex' : 'flex'
            }`}
          >
            <div>{renderActiveStepForm()}</div>

            {/* Step Navigation Buttons */}
            <div className="mt-8 pt-4 border-t border-slate-200 flex items-center justify-between">
              {prevStep ? (
                <button
                  onClick={() => setActiveStep(prevStep)}
                  className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Previous</span>
                </button>
              ) : (
                <div />
              )}

              {nextStep && (
                <button
                  onClick={() => setActiveStep(nextStep)}
                  className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm transition"
                >
                  <span>Next Step</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Right Column: Live Resume Preview */}
          <div
            className={`lg:col-span-7 bg-white rounded-2xl shadow-sm border border-slate-200/80 overflow-hidden flex flex-col ${
              mobileView === 'edit' ? 'hidden lg:flex' : 'flex'
            }`}
          >
            <ResumePreview exportRef={exportRef} />
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer />

      {/* Auth & Config Modal */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        initialTab={authModalTab}
      />
    </div>
  );
}
