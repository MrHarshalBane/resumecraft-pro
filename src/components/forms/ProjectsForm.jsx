import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addProject, updateProject, deleteProject } from '../../redux/resumeSlice';
import { Plus, Trash2, FolderGit2 } from 'lucide-react';

export default function ProjectsForm() {
  const dispatch = useDispatch();
  const projects = useSelector((state) => state.resume.projects) || [];

  const handleAdd = () => {
    dispatch(addProject());
  };

  const handleChange = (id, field, value) => {
    dispatch(updateProject({ id, data: { [field]: value } }));
  };

  const handleDelete = (id) => {
    dispatch(deleteProject(id));
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center border-b border-slate-200 pb-3">
        <div>
          <h2 className="text-lg font-bold text-slate-800">Featured Projects</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Showcase your best open source contributions, web apps, or client projects.
          </p>
        </div>
        <button
          onClick={handleAdd}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-xs font-semibold shadow-sm transition"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Project
        </button>
      </div>

      {projects.length === 0 ? (
        <div className="text-center py-10 bg-slate-50 rounded-lg border border-dashed border-slate-300">
          <FolderGit2 className="w-8 h-8 text-slate-400 mx-auto mb-2" />
          <p className="text-sm font-medium text-slate-600">No projects added yet.</p>
          <button
            onClick={handleAdd}
            className="mt-3 text-xs font-semibold text-blue-600 hover:text-blue-800"
          >
            + Add your first project
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {projects.map((proj, idx) => (
            <div key={proj.id} className="p-4 bg-white border border-slate-200 rounded-lg shadow-sm space-y-3 relative">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                  Project #{idx + 1}
                </span>
                <button
                  onClick={() => handleDelete(proj.id)}
                  className="text-rose-500 hover:text-rose-700 p-1 rounded hover:bg-rose-50 transition"
                  title="Remove this project"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {/* Project Title */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Project Title *</label>
                  <input
                    type="text"
                    value={proj.title || ''}
                    onChange={(e) => handleChange(proj.id, 'title', e.target.value)}
                    placeholder="e.g. CloudResume & Portfolio Engine"
                    className="w-full px-3 py-1.5 text-sm bg-white border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>

                {/* Tech Stack */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Tech Stack</label>
                  <input
                    type="text"
                    value={proj.techStack || ''}
                    onChange={(e) => handleChange(proj.id, 'techStack', e.target.value)}
                    placeholder="e.g. React, Redux, Firebase, Tailwind CSS"
                    className="w-full px-3 py-1.5 text-sm bg-white border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>

                {/* Live Link */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Live URL / Demo</label>
                  <input
                    type="url"
                    value={proj.liveLink || ''}
                    onChange={(e) => handleChange(proj.id, 'liveLink', e.target.value)}
                    placeholder="https://myproject.com"
                    className="w-full px-3 py-1.5 text-sm bg-white border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>

                {/* GitHub / Repo Link */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">GitHub / Source Repo</label>
                  <input
                    type="url"
                    value={proj.repoLink || ''}
                    onChange={(e) => handleChange(proj.id, 'repoLink', e.target.value)}
                    placeholder="https://github.com/username/project"
                    className="w-full px-3 py-1.5 text-sm bg-white border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>

                {/* Description */}
                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Project Description & Results</label>
                  <textarea
                    rows={3}
                    value={proj.description || ''}
                    onChange={(e) => handleChange(proj.id, 'description', e.target.value)}
                    placeholder="Briefly describe what the application does, key architectural decisions, and tangible performance achievements..."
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
