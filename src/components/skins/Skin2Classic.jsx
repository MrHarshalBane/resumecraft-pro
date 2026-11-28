import React from 'react';

export default function Skin2Classic({ data }) {
  const { contact, education = [], experience = [], projects = [], skills = [], certifications = [], themeColor = '#1e293b' } = data;

  return (
    <div className="resume-paper bg-white text-slate-900 p-10 shadow-md rounded-lg max-w-[850px] mx-auto min-h-[1050px] font-serif">
      {/* Header Centered */}
      <div className="text-center pb-4 border-b-2" style={{ borderColor: themeColor }}>
        <h1 className="text-3xl font-bold uppercase tracking-wider text-slate-900">
          {contact.firstName || 'FIRST'} {contact.lastName || 'LAST'}
        </h1>
        {contact.title && (
          <p className="text-sm font-sans tracking-wide text-slate-600 mt-1 uppercase">{contact.title}</p>
        )}

        <div className="flex justify-center flex-wrap gap-x-3 text-xs font-sans text-slate-600 mt-3">
          {contact.email && <span>{contact.email}</span>}
          {contact.phone && <span>• {contact.phone}</span>}
          {(contact.city || contact.state) && (
            <span>• {[contact.city, contact.state, contact.country].filter(Boolean).join(', ')}</span>
          )}
          {contact.linkedin && <span>• <a href={contact.linkedin} className="underline">LinkedIn</a></span>}
          {contact.github && <span>• <a href={contact.github} className="underline">GitHub</a></span>}
        </div>
      </div>

      {/* Summary */}
      {contact.summary && (
        <section className="mt-5">
          <h2 className="text-sm font-bold uppercase tracking-widest border-b pb-1 mb-2" style={{ color: themeColor, borderColor: '#cbd5e1' }}>
            Professional Summary
          </h2>
          <p className="text-xs font-sans text-slate-700 leading-relaxed text-justify">{contact.summary}</p>
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="mt-5">
          <h2 className="text-sm font-bold uppercase tracking-widest border-b pb-1 mb-3" style={{ color: themeColor, borderColor: '#cbd5e1' }}>
            Professional Experience
          </h2>
          <div className="space-y-4">
            {experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline font-sans text-xs">
                  <span className="font-bold text-slate-900 text-sm font-serif">{exp.jobTitle}</span>
                  <span className="text-slate-600 italic">
                    {exp.startDate} – {exp.currentlyWorking ? 'Present' : exp.endDate}
                  </span>
                </div>
                <div className="flex justify-between items-center text-xs font-sans text-slate-600 mb-1">
                  <span className="font-medium italic">{exp.organization}</span>
                  <span>{[exp.city, exp.state].filter(Boolean).join(', ')}</span>
                </div>
                {exp.description && (
                  <p className="text-xs font-sans text-slate-700 whitespace-pre-line leading-relaxed">{exp.description}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="mt-5">
          <h2 className="text-sm font-bold uppercase tracking-widest border-b pb-1 mb-3" style={{ color: themeColor, borderColor: '#cbd5e1' }}>
            Education
          </h2>
          <div className="space-y-3 font-sans">
            {education.map((edu) => (
              <div key={edu.id} className="text-xs">
                <div className="flex justify-between items-baseline">
                  <span className="font-bold text-slate-900 text-sm font-serif">{edu.college}</span>
                  <span className="text-slate-600 italic">{edu.startYear} – {edu.endYear}</span>
                </div>
                <div className="flex justify-between text-slate-700 mt-0.5">
                  <span>{edu.degree} {edu.fieldOfStudy ? `in ${edu.fieldOfStudy}` : ''}</span>
                  {edu.cgpa && <span className="font-medium">GPA: {edu.cgpa}</span>}
                </div>
                {edu.description && (
                  <p className="text-slate-600 text-[11px] mt-1">{edu.description}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section className="mt-5">
          <h2 className="text-sm font-bold uppercase tracking-widest border-b pb-1 mb-3" style={{ color: themeColor, borderColor: '#cbd5e1' }}>
            Key Projects
          </h2>
          <div className="space-y-3 font-sans">
            {projects.map((proj) => (
              <div key={proj.id} className="text-xs">
                <div className="flex justify-between items-baseline">
                  <span className="font-bold text-slate-900 font-serif text-sm">{proj.title}</span>
                  <div className="space-x-2 text-slate-500 text-[11px]">
                    {proj.liveLink && <a href={proj.liveLink} className="underline">View Live</a>}
                    {proj.repoLink && <a href={proj.repoLink} className="underline">Source</a>}
                  </div>
                </div>
                {proj.techStack && (
                  <div className="text-[11px] text-slate-600 italic mb-1">Tech Stack: {proj.techStack}</div>
                )}
                {proj.description && (
                  <p className="text-slate-700 leading-relaxed">{proj.description}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <section className="mt-5">
          <h2 className="text-sm font-bold uppercase tracking-widest border-b pb-1 mb-2" style={{ color: themeColor, borderColor: '#cbd5e1' }}>
            Technical Competencies
          </h2>
          <p className="text-xs font-sans text-slate-700 leading-relaxed">
            {skills.map((s) => s.name).join(' • ')}
          </p>
        </section>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <section className="mt-5">
          <h2 className="text-sm font-bold uppercase tracking-widest border-b pb-1 mb-2" style={{ color: themeColor, borderColor: '#cbd5e1' }}>
            Certifications & Honors
          </h2>
          <div className="space-y-1 font-sans text-xs text-slate-700">
            {certifications.map((c) => (
              <div key={c.id}>
                • <span className="font-semibold">{c.name}</span> – {c.issuer} {c.year ? `(${c.year})` : ''}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
