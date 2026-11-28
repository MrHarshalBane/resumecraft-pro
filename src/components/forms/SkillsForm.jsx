import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addSkill, deleteSkill, addCertification, deleteCertification } from '../../redux/resumeSlice';
import { Plus, Trash2, Award, Sparkles } from 'lucide-react';

export default function SkillsForm() {
  const dispatch = useDispatch();
  const skills = useSelector((state) => state.resume.skills) || [];
  const certifications = useSelector((state) => state.resume.certifications) || [];

  const [newSkillInput, setNewSkillInput] = useState('');
  const [newCertName, setNewCertName] = useState('');
  const [newCertIssuer, setNewCertIssuer] = useState('');
  const [newCertYear, setNewCertYear] = useState('');

  const handleAddSkill = (e) => {
    e.preventDefault();
    if (!newSkillInput.trim()) return;
    dispatch(addSkill({ id: 'sk-' + Date.now(), name: newSkillInput.trim() }));
    setNewSkillInput('');
  };

  const handleAddCert = (e) => {
    e.preventDefault();
    if (!newCertName.trim()) return;
    dispatch(
      addCertification({
        id: 'cert-' + Date.now(),
        name: newCertName.trim(),
        issuer: newCertIssuer.trim(),
        year: newCertYear.trim(),
      })
    );
    setNewCertName('');
    setNewCertIssuer('');
    setNewCertYear('');
  };

  return (
    <div className="space-y-8">
      {/* Skills Section */}
      <div>
        <div className="border-b border-slate-200 pb-3 mb-4">
          <h2 className="text-lg font-bold text-slate-800">Skills & Competencies</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Add relevant technologies, frameworks, and domain expertise.
          </p>
        </div>

        {/* Add Skill Input Form */}
        <form onSubmit={handleAddSkill} className="flex gap-2 mb-4">
          <input
            type="text"
            value={newSkillInput}
            onChange={(e) => setNewSkillInput(e.target.value)}
            placeholder="Type a skill (e.g. React, TypeScript, Docker, Kubernetes) and press Enter"
            className="flex-1 px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-semibold flex items-center gap-1.5 shadow-sm transition"
          >
            <Plus className="w-4 h-4" />
            Add
          </button>
        </form>

        {/* Skills Chips */}
        <div className="flex flex-wrap gap-2 min-h-[40px] p-3 bg-slate-50 border border-slate-200 rounded-lg">
          {skills.length === 0 ? (
            <span className="text-xs text-slate-400 italic">No skills added yet. Type above to add one!</span>
          ) : (
            skills.map((skill) => (
              <span
                key={skill.id}
                className="inline-flex items-center gap-1.5 px-3 py-1 bg-white border border-slate-300 text-slate-700 rounded-full text-xs font-medium shadow-2xs group"
              >
                <span>{skill.name}</span>
                <button
                  type="button"
                  onClick={() => dispatch(deleteSkill(skill.id))}
                  className="text-slate-400 hover:text-rose-600 transition"
                  title="Remove skill"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </span>
            ))
          )}
        </div>
      </div>

      {/* Certifications Section */}
      <div>
        <div className="border-b border-slate-200 pb-3 mb-4">
          <h2 className="text-lg font-bold text-slate-800">Certifications & Honors</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Add official certifications, online credentials, and awards.
          </p>
        </div>

        {/* Add Cert Form */}
        <form onSubmit={handleAddCert} className="grid grid-cols-1 md:grid-cols-3 gap-2 mb-4">
          <input
            type="text"
            value={newCertName}
            onChange={(e) => setNewCertName(e.target.value)}
            placeholder="Certification Name *"
            className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
          <input
            type="text"
            value={newCertIssuer}
            onChange={(e) => setNewCertIssuer(e.target.value)}
            placeholder="Issuer (e.g. AWS, Meta)"
            className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
          <div className="flex gap-2">
            <input
              type="text"
              value={newCertYear}
              onChange={(e) => setNewCertYear(e.target.value)}
              placeholder="Year (e.g. 2023)"
              className="w-24 px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
            <button
              type="submit"
              className="flex-1 px-3 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-lg text-sm font-semibold flex items-center justify-center gap-1 shadow-sm transition"
            >
              <Plus className="w-4 h-4" />
              Add
            </button>
          </div>
        </form>

        {/* Certifications List */}
        <div className="space-y-2">
          {certifications.map((cert) => (
            <div
              key={cert.id}
              className="flex justify-between items-center p-3 bg-white border border-slate-200 rounded-lg text-xs"
            >
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-amber-500" />
                <span className="font-semibold text-slate-800">{cert.name}</span>
                {cert.issuer && <span className="text-slate-500">by {cert.issuer}</span>}
                {cert.year && <span className="text-slate-400">({cert.year})</span>}
              </div>
              <button
                onClick={() => dispatch(deleteCertification(cert.id))}
                className="text-slate-400 hover:text-rose-600 p-1 rounded"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
