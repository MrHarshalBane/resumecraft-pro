import React from 'react';
import { Mail, Phone, MapPin, Globe } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../icons/SocialIcons';

export default function Skin1Modern({ data }) {
  const { contact, education = [], experience = [], projects = [], skills = [], certifications = [], themeColor = '#2563eb' } = data;

  return (
    <div className="resume-paper bg-white text-slate-800 p-8 shadow-md rounded-lg max-w-[850px] mx-auto min-h-[1050px] flex flex-col justify-between">
      <div>
        {/* Header Banner */}
        <header className="border-b-2 pb-6 mb-6" style={{ borderColor: themeColor }}>
          <div className="flex items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
                {contact.firstName || 'Your'} <span style={{ color: themeColor }}>{contact.lastName || 'Name'}</span>
              </h1>
              {contact.title && (
                <p className="text-lg font-medium text-slate-600 mt-1">{contact.title}</p>
              )}
            </div>
            {contact.photoUrl && (
              <img
                src={contact.photoUrl}
                alt="Profile"
                className="w-20 h-20 rounded-full object-cover border-2 shadow-sm"
                style={{ borderColor: themeColor }}
              />
            )}
          </div>

          {/* Contact Details Chips */}
          <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-600 mt-4">
            {contact.email && (
              <span className="flex items-center gap-1">
                <Mail className="w-3.5 h-3.5" style={{ color: themeColor }} />
                <a href={`mailto:${contact.email}`} className="hover:underline">{contact.email}</a>
              </span>
            )}
            {contact.phone && (
              <span className="flex items-center gap-1">
                <Phone className="w-3.5 h-3.5" style={{ color: themeColor }} />
                <span>{contact.phone}</span>
              </span>
            )}
            {(contact.city || contact.state) && (
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" style={{ color: themeColor }} />
                <span>{[contact.city, contact.state, contact.country].filter(Boolean).join(', ')}</span>
              </span>
            )}
            {contact.linkedin && (
              <span className="flex items-center gap-1">
                <LinkedinIcon className="w-3.5 h-3.5" style={{ color: themeColor }} />
                <a href={contact.linkedin} target="_blank" rel="noreferrer" className="hover:underline">LinkedIn</a>
              </span>
            )}
            {contact.github && (
              <span className="flex items-center gap-1">
                <GithubIcon className="w-3.5 h-3.5" style={{ color: themeColor }} />
                <a href={contact.github} target="_blank" rel="noreferrer" className="hover:underline">GitHub</a>
              </span>
            )}
            {contact.portfolio && (
              <span className="flex items-center gap-1">
                <Globe className="w-3.5 h-3.5" style={{ color: themeColor }} />
                <a href={contact.portfolio} target="_blank" rel="noreferrer" className="hover:underline">Portfolio</a>
              </span>
            )}
          </div>
        </header>

        {/* Summary */}
        {contact.summary && (
          <section className="mb-6">
            <h2 className="text-xs uppercase font-bold tracking-wider mb-2 flex items-center gap-2" style={{ color: themeColor }}>
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: themeColor }} />
              Professional Summary
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed">{contact.summary}</p>
          </section>
        )}

        {/* 2-Column Content Layout */}
        <div className="grid grid-cols-12 gap-6">
          {/* Main Column: Experience & Projects */}
          <div className="col-span-8 space-y-6">
            {/* Experience */}
            {experience.length > 0 && (
              <section>
                <h2 className="text-xs uppercase font-bold tracking-wider mb-3 flex items-center gap-2" style={{ color: themeColor }}>
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: themeColor }} />
                  Work Experience
                </h2>
                <div className="space-y-4">
                  {experience.map((exp) => (
                    <div key={exp.id} className="border-l-2 pl-3 relative" style={{ borderColor: '#e2e8f0' }}>
                      <div className="flex justify-between items-baseline flex-wrap">
                        <h3 className="font-semibold text-slate-900 text-sm">{exp.jobTitle}</h3>
                        <span className="text-xs font-medium text-slate-500">
                          {exp.startDate} – {exp.currentlyWorking ? 'Present' : exp.endDate}
                        </span>
                      </div>
                      <div className="text-xs font-medium text-slate-600 mb-1.5">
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
              <section>
                <h2 className="text-xs uppercase font-bold tracking-wider mb-3 flex items-center gap-2" style={{ color: themeColor }}>
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: themeColor }} />
                  Featured Projects
                </h2>
                <div className="space-y-3">
                  {projects.map((proj) => (
                    <div key={proj.id} className="bg-slate-50 p-3 rounded-md border border-slate-100">
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-semibold text-sm text-slate-900">{proj.title}</span>
                        <div className="flex gap-2 text-xs">
                          {proj.liveLink && (
                            <a href={proj.liveLink} target="_blank" rel="noreferrer" className="hover:underline font-medium" style={{ color: themeColor }}>
                              Live
                            </a>
                          )}
                          {proj.repoLink && (
                            <a href={proj.repoLink} target="_blank" rel="noreferrer" className="text-slate-500 hover:underline">
                              Code
                            </a>
                          )}
                        </div>
                      </div>
                      {proj.techStack && (
                        <p className="text-xs text-slate-500 italic mb-1.5">{proj.techStack}</p>
                      )}
                      {proj.description && (
                        <p className="text-xs text-slate-700 leading-relaxed">{proj.description}</p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Sidebar Column: Skills, Education, Certifications */}
          <div className="col-span-4 space-y-6">
            {/* Skills */}
            {skills.length > 0 && (
              <section>
                <h2 className="text-xs uppercase font-bold tracking-wider mb-3 flex items-center gap-2" style={{ color: themeColor }}>
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: themeColor }} />
                  Skills & Tools
                </h2>
                <div className="flex flex-wrap gap-1.5">
                  {skills.map((skill) => (
                    <span
                      key={skill.id}
                      className="text-xs px-2.5 py-1 rounded-md font-medium"
                      style={{ backgroundColor: `${themeColor}15`, color: themeColor }}
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </section>
            )}

            {/* Education */}
            {education.length > 0 && (
              <section>
                <h2 className="text-xs uppercase font-bold tracking-wider mb-3 flex items-center gap-2" style={{ color: themeColor }}>
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: themeColor }} />
                  Education
                </h2>
                <div className="space-y-3">
                  {education.map((edu) => (
                    <div key={edu.id} className="text-xs">
                      <div className="font-semibold text-slate-900">{edu.degree}</div>
                      <div className="text-slate-600">{edu.college}</div>
                      <div className="text-slate-500 text-[11px] mt-0.5">
                        {edu.startYear} – {edu.endYear} {edu.cgpa ? `| GPA: ${edu.cgpa}` : ''}
                      </div>
                      {edu.description && (
                        <p className="text-slate-600 text-[11px] mt-1">{edu.description}</p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Certifications */}
            {certifications.length > 0 && (
              <section>
                <h2 className="text-xs uppercase font-bold tracking-wider mb-3 flex items-center gap-2" style={{ color: themeColor }}>
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: themeColor }} />
                  Certifications
                </h2>
                <div className="space-y-2 text-xs">
                  {certifications.map((cert) => (
                    <div key={cert.id} className="border-l-2 pl-2" style={{ borderColor: themeColor }}>
                      <div className="font-medium text-slate-800">{cert.name}</div>
                      <div className="text-[11px] text-slate-500">{cert.issuer} {cert.year ? `(${cert.year})` : ''}</div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
