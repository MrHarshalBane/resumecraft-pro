import React from 'react';
import { Mail, Phone, MapPin, Globe } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../icons/SocialIcons';

export default function Skin4Creative({ data }) {
  const { contact, education = [], experience = [], projects = [], skills = [], certifications = [], themeColor = '#7c3aed' } = data;

  return (
    <div className="resume-paper bg-white text-slate-800 shadow-md rounded-lg max-w-[850px] mx-auto min-h-[1050px] flex overflow-hidden">
      {/* Left Accent Sidebar */}
      <div className="w-[280px] p-6 text-white flex flex-col justify-between shrink-0" style={{ backgroundColor: themeColor }}>
        <div>
          {/* Avatar if exists */}
          {contact.photoUrl ? (
            <div className="mb-4 text-center">
              <img
                src={contact.photoUrl}
                alt="Avatar"
                className="w-24 h-24 rounded-full mx-auto object-cover border-4 border-white/30 shadow"
              />
            </div>
          ) : (
            <div className="w-20 h-20 rounded-full mx-auto bg-white/20 flex items-center justify-center font-bold text-2xl mb-4 border-2 border-white/30">
              {contact.firstName ? contact.firstName[0] : 'R'}
            </div>
          )}

          <h1 className="text-xl font-bold tracking-tight text-center leading-snug">
            {contact.firstName} {contact.lastName}
          </h1>
          {contact.title && (
            <p className="text-xs text-white/80 text-center font-medium mt-1">{contact.title}</p>
          )}

          {/* Contact Details */}
          <div className="mt-6 space-y-2.5 text-xs text-white/90">
            <h2 className="text-[10px] uppercase font-bold tracking-widest text-white/70 border-b border-white/20 pb-1 mb-2">
              Contact
            </h2>
            {contact.email && (
              <div className="flex items-center gap-2 break-all">
                <Mail className="w-3.5 h-3.5 shrink-0 text-white/80" />
                <span>{contact.email}</span>
              </div>
            )}
            {contact.phone && (
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 shrink-0 text-white/80" />
                <span>{contact.phone}</span>
              </div>
            )}
            {(contact.city || contact.state) && (
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 shrink-0 text-white/80" />
                <span>{[contact.city, contact.state, contact.country].filter(Boolean).join(', ')}</span>
              </div>
            )}
            {contact.linkedin && (
              <div className="flex items-center gap-2">
                <LinkedinIcon className="w-3.5 h-3.5 shrink-0 text-white/80" />
                <a href={contact.linkedin} target="_blank" rel="noreferrer" className="underline hover:text-white">LinkedIn</a>
              </div>
            )}
            {contact.github && (
              <div className="flex items-center gap-2">
                <GithubIcon className="w-3.5 h-3.5 shrink-0 text-white/80" />
                <a href={contact.github} target="_blank" rel="noreferrer" className="underline hover:text-white">GitHub</a>
              </div>
            )}
          </div>

          {/* Skills in Sidebar */}
          {skills.length > 0 && (
            <div className="mt-6">
              <h2 className="text-[10px] uppercase font-bold tracking-widest text-white/70 border-b border-white/20 pb-1 mb-2.5">
                Competencies
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {skills.map((skill) => (
                  <span
                    key={skill.id}
                    className="text-[11px] bg-white/20 px-2 py-0.5 rounded text-white font-medium"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Education in Sidebar */}
          {education.length > 0 && (
            <div className="mt-6">
              <h2 className="text-[10px] uppercase font-bold tracking-widest text-white/70 border-b border-white/20 pb-1 mb-2.5">
                Education
              </h2>
              <div className="space-y-3 text-xs">
                {education.map((edu) => (
                  <div key={edu.id} className="text-white/90">
                    <div className="font-semibold text-white">{edu.degree}</div>
                    <div className="text-white/80 text-[11px]">{edu.college}</div>
                    <div className="text-white/60 text-[10px]">{edu.startYear} – {edu.endYear}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right Main Body */}
      <div className="flex-1 p-8 space-y-6">
        {/* Summary */}
        {contact.summary && (
          <section>
            <h2 className="text-xs uppercase font-bold tracking-wider mb-2" style={{ color: themeColor }}>
              About Me
            </h2>
            <p className="text-xs text-slate-700 leading-relaxed">{contact.summary}</p>
          </section>
        )}

        {/* Experience with Timeline styling */}
        {experience.length > 0 && (
          <section>
            <h2 className="text-xs uppercase font-bold tracking-wider mb-4" style={{ color: themeColor }}>
              Professional Journey
            </h2>
            <div className="space-y-5 border-l-2 pl-4 ml-1" style={{ borderColor: `${themeColor}40` }}>
              {experience.map((exp) => (
                <div key={exp.id} className="relative">
                  <span
                    className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full border-2 border-white"
                    style={{ backgroundColor: themeColor }}
                  />
                  <div className="flex justify-between items-baseline">
                    <h3 className="font-semibold text-slate-900 text-sm">{exp.jobTitle}</h3>
                    <span className="text-[11px] text-slate-500 font-medium">
                      {exp.startDate} – {exp.currentlyWorking ? 'Present' : exp.endDate}
                    </span>
                  </div>
                  <div className="text-xs font-medium text-slate-600 mb-1">{exp.organization}</div>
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
            <h2 className="text-xs uppercase font-bold tracking-wider mb-3" style={{ color: themeColor }}>
              Featured Work
            </h2>
            <div className="space-y-3">
              {projects.map((proj) => (
                <div key={proj.id} className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-semibold text-slate-900">{proj.title}</span>
                    <div className="flex gap-2">
                      {proj.liveLink && (
                        <a href={proj.liveLink} target="_blank" rel="noreferrer" className="underline font-medium" style={{ color: themeColor }}>
                          Live App
                        </a>
                      )}
                    </div>
                  </div>
                  {proj.techStack && (
                    <div className="text-[10px] text-slate-500 font-mono mt-0.5">{proj.techStack}</div>
                  )}
                  {proj.description && (
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">{proj.description}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Certifications */}
        {certifications.length > 0 && (
          <section>
            <h2 className="text-xs uppercase font-bold tracking-wider mb-2" style={{ color: themeColor }}>
              Certifications & Credentials
            </h2>
            <div className="space-y-1 text-xs text-slate-700">
              {certifications.map((c) => (
                <div key={c.id}>
                  • <span className="font-medium text-slate-900">{c.name}</span> – {c.issuer} {c.year ? `(${c.year})` : ''}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
