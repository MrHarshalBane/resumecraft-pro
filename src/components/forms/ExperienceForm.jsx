import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addExperience, updateExperience, deleteExperience } from '../../redux/resumeSlice';
import { Plus, Trash2, Briefcase } from 'lucide-react';

export default function ExperienceForm() {
  const dispatch = useDispatch();
  const experience = useSelector((state) => state.resume.experience) || [];

  const handleAdd = () => {
    dispatch(addExperience());
  };

  const handleChange = (id, field, value) => {
    dispatch(updateExperience({ id, data: { [field]: value } }));
  };

  const handleDelete = (id) => {
    dispatch(deleteExperience(id));
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center border-b border-slate-200 pb-3">
        <div>
          <h2 className="text-lg font-bold text-slate-800">Work Experience</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Add full-time roles, internships, or freelance experience.
          </p>
        </div>
        <button
          onClick={handleAdd}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-xs font-semibold shadow-sm transition"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Experience
        </button>
      </div>

      {experience.length === 0 ? (
        <div className="text-center py-10 bg-slate-50 rounded-lg border border-dashed border-slate-300">
          <Briefcase className="w-8 h-8 text-slate-400 mx-auto mb-2" />
          <p className="text-sm font-medium text-slate-600">No work experience added yet.</p>
          <button
            onClick={handleAdd}
            className="mt-3 text-xs font-semibold text-blue-600 hover:text-blue-800"
          >
            + Add your first work experience
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {experience.map((exp, idx) => (
            <div key={exp.id} className="p-4 bg-white border border-slate-200 rounded-lg shadow-sm space-y-3 relative">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                  Position #{idx + 1}
                </span>
                <button
                  onClick={() => handleDelete(exp.id)}
                  className="text-rose-500 hover:text-rose-700 p-1 rounded hover:bg-rose-50 transition"
                  title="Remove this experience entry"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {/* Job Title */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Job Title *</label>
                  <input
                    type="text"
                    value={exp.jobTitle || ''}
                    onChange={(e) => handleChange(exp.id, 'jobTitle', e.target.value)}
                    placeholder="e.g. Senior Frontend Developer"
                    className="w-full px-3 py-1.5 text-sm bg-white border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>

                {/* Company / Organization */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Organization / Company *</label>
                  <input
                    type="text"
                    value={exp.organization || ''}
                    onChange={(e) => handleChange(exp.id, 'organization', e.target.value)}
                    placeholder="e.g. Stripe Inc."
                    className="w-full px-3 py-1.5 text-sm bg-white border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>

                {/* City & State */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Location</label>
                  <input
                    type="text"
                    value={exp.city || ''}
                    onChange={(e) => handleChange(exp.id, 'city', e.target.value)}
                    placeholder="e.g. San Francisco, CA (or Remote)"
                    className="w-full px-3 py-1.5 text-sm bg-white border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>

                {/* Date Fields & Checkbox */}
                <div className="flex gap-2 items-center">
                  <div className="flex-1">
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Start Date</label>
                    <input
                      type="text"
                      value={exp.startDate || ''}
                      onChange={(e) => handleChange(exp.id, 'startDate', e.target.value)}
                      placeholder="e.g. 2021-03"
                      className="w-full px-3 py-1.5 text-sm bg-white border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                  </div>
                  <div className="flex-1">
                    <label className="block text-xs font-semibold text-slate-700 mb-1">End Date</label>
                    <input
                      type="text"
                      value={exp.currentlyWorking ? 'Present' : exp.endDate || ''}
                      disabled={exp.currentlyWorking}
                      onChange={(e) => handleChange(exp.id, 'endDate', e.target.value)}
                      placeholder="e.g. Present"
                      className="w-full px-3 py-1.5 text-sm bg-white border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none disabled:bg-slate-100 disabled:text-slate-400"
                    />
                  </div>
                </div>

                <div className="md:col-span-2 flex items-center gap-2">
                  <input
                    type="checkbox"
                    id={`currentlyWorking-${exp.id}`}
                    checked={exp.currentlyWorking || false}
                    onChange={(e) => handleChange(exp.id, 'currentlyWorking', e.target.checked)}
                    className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                  />
                  <label htmlFor={`currentlyWorking-${exp.id}`} className="text-xs font-medium text-slate-700 cursor-pointer">
                    I currently work in this role
                  </label>
                </div>

                {/* Description */}
                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Key Achievements & Responsibilities (Use bullet points • for best results)
                  </label>
                  <textarea
                    rows={4}
                    value={exp.description || ''}
                    onChange={(e) => handleChange(exp.id, 'description', e.target.value)}
                    placeholder="• Spearheaded feature development reducing load time by 30%...&#10;• Led cross-functional squad of 5 engineers to deliver core API..."
                    className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none leading-relaxed"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
