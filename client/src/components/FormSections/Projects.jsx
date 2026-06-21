import { useCV } from '../../context/CVContext.jsx';

const emptyEntry = () => ({ title: '', techStack: '', description: '', githubLink: '' });

const Projects = () => {
  const { cvData, setCvData } = useCV();
  const list = cvData.projects;

  const update = (i, field, value) => {
    const next = [...list];
    next[i] = { ...next[i], [field]: value };
    setCvData({ ...cvData, projects: next });
  };

  const add = () => setCvData({ ...cvData, projects: [...list, emptyEntry()] });

  const remove = (i) =>
    setCvData({
      ...cvData,
      projects: list.filter((_, idx) => idx !== i),
    });

  return (
    <div className="space-y-4">
      {list.length === 0 && (
        <p className="rounded-md bg-slate-50 p-4 text-sm text-slate-500">
          No projects added yet.
        </p>
      )}

      {list.map((p, i) => (
        <div key={i} className="rounded-lg border border-slate-200 p-4">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-700">
              Project #{i + 1}
            </p>
            <button onClick={() => remove(i)} className="btn-danger">
              Remove
            </button>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">
                Title
              </label>
              <input
                value={p.title}
                onChange={(e) => update(i, 'title', e.target.value)}
                className="input-field"
                placeholder="Project name"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">
                Tech Stack
              </label>
              <input
                value={p.techStack}
                onChange={(e) => update(i, 'techStack', e.target.value)}
                className="input-field"
                placeholder="React, Node.js, MongoDB"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-medium text-slate-600">
                GitHub / Live Link
              </label>
              <input
                value={p.githubLink}
                onChange={(e) => update(i, 'githubLink', e.target.value)}
                className="input-field"
                placeholder="https://github.com/..."
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-medium text-slate-600">
                Description
              </label>
              <textarea
                rows={4}
                value={p.description}
                onChange={(e) => update(i, 'description', e.target.value)}
                className="input-field"
                placeholder="What it does and what you contributed..."
              />
            </div>
          </div>
        </div>
      ))}

      <button onClick={add} className="btn-secondary">
        + Add Project
      </button>
    </div>
  );
};

export default Projects;