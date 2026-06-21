import { useCV } from '../../context/CVContext.jsx';

const emptyEntry = () => ({ institution: '', degree: '', year: '', cgpa: '' });

const Education = () => {
  const { cvData, setCvData } = useCV();
  const list = cvData.education;

  const update = (i, field, value) => {
    const next = [...list];
    next[i] = { ...next[i], [field]: value };
    setCvData({ ...cvData, education: next });
  };

  const add = () =>
    setCvData({ ...cvData, education: [...list, emptyEntry()] });

  const remove = (i) =>
    setCvData({
      ...cvData,
      education: list.filter((_, idx) => idx !== i),
    });

  return (
    <div className="space-y-4">
      {list.length === 0 && (
        <p className="rounded-md bg-slate-50 p-4 text-sm text-slate-500">
          No education entries added yet.
        </p>
      )}

      {list.map((e, i) => (
        <div key={i} className="rounded-lg border border-slate-200 p-4">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-700">
              Education #{i + 1}
            </p>
            <button onClick={() => remove(i)} className="btn-danger">
              Remove
            </button>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-medium text-slate-600">
                Institution
              </label>
              <input
                value={e.institution}
                onChange={(ev) => update(i, 'institution', ev.target.value)}
                className="input-field"
                placeholder="University of Example"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">
                Degree
              </label>
              <input
                value={e.degree}
                onChange={(ev) => update(i, 'degree', ev.target.value)}
                className="input-field"
                placeholder="B.Sc. in Computer Science"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">
                Year
              </label>
              <input
                value={e.year}
                onChange={(ev) => update(i, 'year', ev.target.value)}
                className="input-field"
                placeholder="2020 – 2024"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">
                CGPA / Grade
              </label>
              <input
                value={e.cgpa}
                onChange={(ev) => update(i, 'cgpa', ev.target.value)}
                className="input-field"
                placeholder="3.8 / 4.0"
              />
            </div>
          </div>
        </div>
      ))}

      <button onClick={add} className="btn-secondary">
        + Add Education
      </button>
    </div>
  );
};

export default Education;