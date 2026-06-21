import { useCV } from '../../context/CVContext.jsx';

const emptyEntry = () => ({ name: '', issuer: '', year: '' });

const Certifications = () => {
  const { cvData, setCvData } = useCV();
  const list = cvData.certifications;

  const update = (i, field, value) => {
    const next = [...list];
    next[i] = { ...next[i], [field]: value };
    setCvData({ ...cvData, certifications: next });
  };

  const add = () =>
    setCvData({ ...cvData, certifications: [...list, emptyEntry()] });

  const remove = (i) =>
    setCvData({
      ...cvData,
      certifications: list.filter((_, idx) => idx !== i),
    });

  return (
    <div className="space-y-4">
      {list.length === 0 && (
        <p className="rounded-md bg-slate-50 p-4 text-sm text-slate-500">
          No certifications added yet.
        </p>
      )}

      {list.map((c, i) => (
        <div key={i} className="rounded-lg border border-slate-200 p-4">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-700">
              Certification #{i + 1}
            </p>
            <button onClick={() => remove(i)} className="btn-danger">
              Remove
            </button>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="sm:col-span-3">
              <label className="mb-1 block text-xs font-medium text-slate-600">
                Name
              </label>
              <input
                value={c.name}
                onChange={(e) => update(i, 'name', e.target.value)}
                className="input-field"
                placeholder="AWS Certified Developer"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">
                Issuer
              </label>
              <input
                value={c.issuer}
                onChange={(e) => update(i, 'issuer', e.target.value)}
                className="input-field"
                placeholder="Amazon"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">
                Year
              </label>
              <input
                value={c.year}
                onChange={(e) => update(i, 'year', e.target.value)}
                className="input-field"
                placeholder="2024"
              />
            </div>
          </div>
        </div>
      ))}

      <button onClick={add} className="btn-secondary">
        + Add Certification
      </button>
    </div>
  );
};

export default Certifications;