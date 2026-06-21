import { useCV } from '../../context/CVContext.jsx';

const fields = [
  { name: 'name', label: 'Full Name', required: true },
  { name: 'email', label: 'Email', type: 'email', required: true },
  { name: 'phone', label: 'Phone' },
  { name: 'linkedin', label: 'LinkedIn URL' },
  { name: 'github', label: 'GitHub URL' },
  { name: 'address', label: 'Address' },
  { name: 'photoUrl', label: 'Profile Photo URL' },
];

const PersonalInfo = ({ errors = {} }) => {
  const { cvData, updatePersonalInfo } = useCV();
  const info = cvData.personalInfo;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {fields.map((f) => (
          <div key={f.name} className={f.name === 'address' ? 'sm:col-span-2' : ''}>
            <label className="mb-1 block text-xs font-medium text-slate-600">
              {f.label}
              {f.required && <span className="ml-1 text-red-500">*</span>}
            </label>
            <input
              type={f.type || 'text'}
              value={info[f.name] || ''}
              onChange={(e) => updatePersonalInfo(f.name, e.target.value)}
              className={`input-field ${errors[f.name] ? 'input-error' : ''}`}
              placeholder={`Enter your ${f.label.toLowerCase()}`}
            />
          </div>
        ))}
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-slate-600">
          Professional Summary
        </label>
        <textarea
          rows={5}
          value={info.summary || ''}
          onChange={(e) => updatePersonalInfo('summary', e.target.value)}
          className="input-field"
          placeholder="A short summary of your background, strengths, and goals..."
        />
      </div>
    </div>
  );
};

export default PersonalInfo;