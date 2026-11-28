import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addEducation, updateEducation, deleteEducation } from '../../redux/resumeSlice';
import { Plus, Trash2, GraduationCap } from 'lucide-react';

export default function EducationForm() {
  const dispatch = useDispatch();
  const education = useSelector((state) => state.resume.education) || [];

  const handleAdd = () => {
    dispatch(addEducation());
  };

  const handleChange = (id, field, value) => {
    dispatch(updateEducation({ id, data: { [field]: value } }));
  };

  const handleDelete = (id) => {
    dispatch(deleteEducation(id));
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center border-b border-slate-200 pb-3">
        <div>
          <h2 className="text-lg font-bold text-slate-800">Education Details</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Add your degrees, universities, certifications, and grades.
          </p>
        </div>
        <button
          onClick={handleAdd}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-xs font-semibold shadow-sm transition"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Education
        </button>
      </div>

      {education.length === 0 ? (
        <div className="text-center py-10 bg-slate-50 rounded-lg border border-dashed border-slate-300">
          <GraduationCap className="w-8 h-8 text-slate-400 mx-auto mb-2" />
          <p className="text-sm font-medium text-slate-600">No education entries added yet.</p>
          <button
            onClick={handleAdd}
            className="mt-3 text-xs font-semibold text-blue-600 hover:text-blue-800"
          >
            + Add your first degree or university
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {education.map((edu, idx) => (
            <div key={edu.id} className="p-4 bg-white border border-slate-200 rounded-lg shadow-sm space-y-3 relative">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                  Education #{idx + 1}
                </span>
                <button
                  onClick={() => handleDelete(edu.id)}
                  className="text-rose-500 hover:text-rose-700 p-1 rounded hover:bg-rose-50 transition"
                  title="Remove this education entry"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {/* College / Institution */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">College / University *</label>
                  <input
                    type="text"
                    value={edu.college || ''}
                    onChange={(e) => handleChange(edu.id, 'college', e.target.value)}
                    placeholder="e.g. University of California, Berkeley"
                    className="w-full px-3 py-1.5 text-sm bg-white border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>

                {/* Degree */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Degree *</label>
                  <input
                    type="text"
                    value={edu.degree || ''}
                    onChange={(e) => handleChange(edu.id, 'degree', e.target.value)}
                    placeholder="e.g. B.S. in Computer Science"
                    className="w-full px-3 py-1.5 text-sm bg-white border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>

                {/* Start Year */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Start Year</label>
                  <input
                    type="text"
                    value={edu.startYear || ''}
                    onChange={(e) => handleChange(edu.id, 'startYear', e.target.value)}
                    placeholder="e.g. 2018"
                    className="w-full px-3 py-1.5 text-sm bg-white border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>

                {/* End Year / Expected */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">End Year / Expected</label>
                  <input
                    type="text"
                    value={edu.endYear || ''}
                    onChange={(e) => handleChange(edu.id, 'endYear', e.target.value)}
                    placeholder="e.g. 2022"
                    className="w-full px-3 py-1.5 text-sm bg-white border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>

                {/* CGPA / Score */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">CGPA / Percentage</label>
                  <input
                    type="text"
                    value={edu.cgpa || ''}
                    onChange={(e) => handleChange(edu.id, 'cgpa', e.target.value)}
                    placeholder="e.g. 3.8 / 4.0 or 85%"
                    className="w-full px-3 py-1.5 text-sm bg-white border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>

                {/* City / Location */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">City & State</label>
                  <input
                    type="text"
                    value={edu.city || ''}
                    onChange={(e) => handleChange(edu.id, 'city', e.target.value)}
                    placeholder="e.g. Berkeley, CA"
                    className="w-full px-3 py-1.5 text-sm bg-white border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>

                {/* Description / Honors */}
                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Key Achievements / Honors</label>
                  <input
                    type="text"
                    value={edu.description || ''}
                    onChange={(e) => handleChange(edu.id, 'description', e.target.value)}
                    placeholder="e.g. Dean's Honor Roll, President of ACM student chapter"
                    className="w-full px-3 py-1.5 text-sm bg-white border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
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
