import React from 'react';
import { Mail, Phone, MapPin, Globe } from 'lucide-react';

export default function Skin5Corporate({ data }) {
  const { contact, education = [], experience = [], projects = [], skills = [], certifications = [], themeColor = '#059669' } = data;

  return (
    <div className="resume-paper bg-white text-slate-800 shadow-md rounded-lg max-w-[850px] mx-auto min-h-[1050px] p-8 flex flex-col justify-between">
      <div>
        {/* Top Corporate Card */}
        <div className="p-6 rounded-lg text-white mb-6 shadow-sm" style={{ backgroundColor: themeColor }}>
          <div className="flex justify-between items-center flex-wrap gap-4">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">
                {contact.firstName || 'First'} {contact.lastName || 'Last'}
              </h1>
              {contact.title && (
                <p className="text-sm text-white/90 font-medium mt-0.5">{contact.title}</p>
              )}
            </div>
            {contact.photoUrl && (
              <img
                src={contact.photoUrl}
                alt="Profile"
                className="w-16 h-16 rounded-full object-cover border-2 border-white shadow"
              />
            )}
          </div>

          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-white/90 mt-4 pt-3 border-t border-white/20">
            {contact.email && <span>{contact.email}</span>}
            {contact.phone && <span>• {contact.phone}</span>}
            {(contact.city || contact.state) && (
              <span>• {[contact.city, contact.state, contact.country].filter(Boolean).join(', ')}</span>
            )}
            {contact.linkedin && <span>• <a href={contact.linkedin} target="_blank" rel="noreferrer" className="underline">LinkedIn</a></span>}
            {contact.github && <span>• <a href={contact.github} target="_blank" rel="noreferrer" className="underline">GitHub</a></span>}
          </div>
        </div>

        {/* Executive Summary */}
        {contact.summary && (
          <section className="mb-5">
            <h2 className="text-xs uppercase font-bold tracking-wider mb-1.5 pb-1 border-b" style={{ color: themeColor, borderColor: '#e2e8f0' }}>
              Executive Summary
            </h2>
            <p className="text-xs text-slate-700 leading-relaxed">{contact.summary}</p>
          </section>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <section className="mb-5">
            <h2 className="text-xs uppercase font-bold tracking-wider mb-2.5 pb-1 border-b" style={{ color: themeColor, borderColor: '#e2e8f0' }}>
              Work History
            </h2>
            <div className="space-y-4">
              {experience.map((exp) => (
                <div key={exp.id} className="bg-slate-50/70 p-3 rounded border border-slate-100">
                  <div className="flex justify-between items-baseline text-xs">
                    <span className="font-bold text-slate-900 text-sm">{exp.jobTitle}</span>
                    <span className="text-slate-500 font-medium text-[11px]">
                      {exp.startDate} – {exp.currentlyWorking ? 'Present' : exp.endDate}
                    </span>
                  </div>
                  <div className="text-xs font-semibold text-slate-600 mb-1.5">
                    {exp.organization} {exp.city ? `• ${exp.city}, ${exp.state || ''}` : ''}
                  </div>
                  {exp.description && (
                    <p className="text-xs text-slate-700 whitespace-pre-line leading-relaxed">{exp.description}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <section className="mb-5">
            <h2 className="text-xs uppercase font-bold tracking-wider mb-2.5 pb-1 border-b" style={{ color: themeColor, borderColor: '#e2e8f0' }}>
              Key Accomplishments & Projects
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {projects.map((proj) => (
                <div key={proj.id} className="border border-slate-200 p-2.5 rounded">
                  <div className="flex justify-between items-center text-xs font-semibold text-slate-900">
                    <span>{proj.title}</span>
                    {proj.liveLink && (
                      <a href={proj.liveLink} target="_blank" rel="noreferrer" className="text-xs font-medium underline" style={{ color: themeColor }}>
                        Demo
                      </a>
                    )}
                  </div>
                  {proj.techStack && (
                    <div className="text-[10px] text-slate-500 font-mono mt-0.5">{proj.techStack}</div>
                  )}
                  {proj.description && (
                    <p className="text-[11px] text-slate-600 mt-1 leading-normal">{proj.description}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education & Skills */}
        <div className="grid grid-cols-2 gap-4">
          {education.length > 0 && (
            <section>
              <h2 className="text-xs uppercase font-bold tracking-wider mb-2 pb-1 border-b" style={{ color: themeColor, borderColor: '#e2e8f0' }}>
                Education
              </h2>
              <div className="space-y-2 text-xs">
                {education.map((edu) => (
                  <div key={edu.id}>
                    <div className="font-semibold text-slate-900">{edu.degree}</div>
                    <div className="text-slate-600">{edu.college}</div>
                    <div className="text-slate-500 text-[11px]">{edu.startYear} – {edu.endYear} {edu.cgpa ? `(${edu.cgpa})` : ''}</div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {skills.length > 0 && (
            <section>
              <h2 className="text-xs uppercase font-bold tracking-wider mb-2 pb-1 border-b" style={{ color: themeColor, borderColor: '#e2e8f0' }}>
                Core Skills
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {skills.map((s) => (
                  <span key={s.id} className="text-xs px-2 py-0.5 rounded font-medium text-slate-800 bg-slate-100 border border-slate-200">
                    {s.name}
                  </span>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
