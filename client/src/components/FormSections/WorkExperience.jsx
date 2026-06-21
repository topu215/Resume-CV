import { useCV } from '../../context/CVContext.jsx';

const emptyEntry = () => ({ company: '', role: '', duration: '', description: '' });

const WorkExperience = () => {
  const { cvData, setCvData } = useCV();
  const list = cvData.experience;

  const update = (i, field, value) => {
    const next = [...list];
    next[i] = { ...next[i], [field]: value };
    setCvData({ ...cvData, experience: next });
  };

  const add = () =>
    setCvData({ ...cvData, experience: [...list, emptyEntry()] });

  const remove = (i) =>
    setCvData({
      ...cvData,
      experience: list.filter((_, idx) => idx !== i),
    });

  return (
    <div className="space-y-4">
      {list.length === 0 && (
        <p className="rounded-md bg-slate-50 p-4 text-sm text-slate-500">
          No work experience added yet. Click "Add" to begin.
        </p>
      )}

      {list.map((exp, i) => (
        <div key={i} className="rounded-lg border border-slate-200 p-4">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-700">
              Experience #{i + 1}
            </p>
            <button onClick={() => remove(i)} className="btn-danger">
              Remove
            </button>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">
                Role / Title
              </label>
              <input
                value={exp.role}
                onChange={(e) => update(i, 'role', e.target.value)}
                className="input-field"
                placeholder="Software Engineer"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">
                Company
              </label>
              <input
                value={exp.company}
                onChange={(e) => update(i, 'company', e.target.value)}
                className="input-field"
                placeholder="Acme Inc."
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-medium text-slate-600">
                Duration
              </label>
              <input
                value={exp.duration}
                onChange={(e) => update(i, 'duration', e.target.value)}
                className="input-field"
                placeholder="Jan 2023 – Present"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-medium text-slate-600">
                Description
              </label>
              <textarea
                rows={4}
                value={exp.description}
                onChange={(e) => update(i, 'description', e.target.value)}
                className="input-field"
                placeholder="Key responsibilities and achievements..."
              />
            </div>
          </div>
        </div>
      ))}

      <button onClick={add} className="btn-secondary">
        + Add Experience
      </button>
    </div>
  );
};

export default WorkExperience;