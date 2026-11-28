import React from 'react';
import { Mail, Phone, MapPin, Globe, ExternalLink } from 'lucide-react';

export default function Skin3Minimal({ data }) {
  const { contact, education = [], experience = [], projects = [], skills = [], certifications = [], themeColor = '#0f172a' } = data;

  return (
    <div className="resume-paper bg-white text-slate-800 p-8 shadow-md rounded-lg max-w-[850px] mx-auto min-h-[1050px] font-sans">
      {/* Sleek Minimal Header */}
      <div className="flex justify-between items-start border-b border-slate-200 pb-5">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 uppercase">
            {contact.firstName || 'Alex'} {contact.lastName || 'Morgan'}
          </h1>
          {contact.title && (
            <p className="text-sm font-medium tracking-wide text-slate-500 mt-0.5" style={{ color: themeColor }}>
              {contact.title}
            </p>
          )}
        </div>
        <div className="text-right text-xs text-slate-600 space-y-0.5">
          {contact.email && <div>{contact.email}</div>}
          {contact.phone && <div>{contact.phone}</div>}
          {(contact.city || contact.state) && (
            <div>{[contact.city, contact.state, contact.country].filter(Boolean).join(', ')}</div>
          )}
          {contact.portfolio && (
            <div className="text-slate-500">{contact.portfolio.replace(/^https?:\/\//, '')}</div>
          )}
        </div>
      </div>

      {/* Summary */}
      {contact.summary && (
        <section className="mt-5">
          <p className="text-xs text-slate-700 leading-relaxed text-slate-600 italic">{contact.summary}</p>
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="mt-6">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-900">Experience</span>
            <div className="flex-1 h-px bg-slate-200" />
          </div>
          <div className="space-y-4">
            {experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between text-xs">
                  <span className="font-semibold text-slate-900">{exp.jobTitle} <span className="font-normal text-slate-500">at {exp.organization}</span></span>
                  <span className="text-slate-500 text-[11px]">{exp.startDate} – {exp.currentlyWorking ? 'Present' : exp.endDate}</span>
                </div>
                {exp.description && (
                  <p className="text-xs text-slate-600 mt-1 whitespace-pre-line leading-relaxed">{exp.description}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section className="mt-6">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-900">Projects</span>
            <div className="flex-1 h-px bg-slate-200" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            {projects.map((proj) => (
              <div key={proj.id} className="border border-slate-200 rounded p-2.5">
                <div className="flex justify-between items-center text-xs font-semibold text-slate-900">
                  <span>{proj.title}</span>
                  {proj.liveLink && (
                    <a href={proj.liveLink} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-slate-700">
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
                {proj.techStack && (
                  <div className="text-[10px] text-slate-400 font-mono mt-0.5">{proj.techStack}</div>
                )}
                {proj.description && (
                  <p className="text-[11px] text-slate-600 mt-1 leading-normal">{proj.description}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education & Skills Dual Columns */}
      <div className="grid grid-cols-2 gap-6 mt-6">
        {/* Education */}
        {education.length > 0 && (
          <section>
            <div className="flex items-center gap-3 mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-900">Education</span>
              <div className="flex-1 h-px bg-slate-200" />
            </div>
            <div className="space-y-2 text-xs">
              {education.map((edu) => (
                <div key={edu.id}>
                  <div className="font-semibold text-slate-900">{edu.degree}</div>
                  <div className="text-slate-600 text-[11px]">{edu.college}</div>
                  <div className="text-slate-400 text-[10px]">{edu.startYear} – {edu.endYear} {edu.cgpa ? `• ${edu.cgpa}` : ''}</div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <section>
            <div className="flex items-center gap-3 mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-900">Skills</span>
              <div className="flex-1 h-px bg-slate-200" />
            </div>
            <div className="flex flex-wrap gap-1">
              {skills.map((skill) => (
                <span
                  key={skill.id}
                  className="text-[11px] px-2 py-0.5 rounded border border-slate-200 text-slate-700 font-mono bg-slate-50"
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Certifications */}
      {certifications.length > 0 && (
        <section className="mt-6">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-900">Certifications</span>
            <div className="flex-1 h-px bg-slate-200" />
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600">
            {certifications.map((c) => (
              <span key={c.id}>
                {c.name} ({c.issuer}{c.year ? `, ${c.year}` : ''})
              </span>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
