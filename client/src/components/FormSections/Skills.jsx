import { useState } from 'react';
import { useCV } from '../../context/CVContext.jsx';

const Skills = () => {
  const { cvData, setCvData } = useCV();
  const [input, setInput] = useState('');

  const addSkill = () => {
    const value = input.trim();
    if (!value) return;
    if (cvData.skills.includes(value)) {
      setInput('');
      return;
    }
    setCvData({ ...cvData, skills: [...cvData.skills, value] });
    setInput('');
  };

  const remove = (skill) =>
    setCvData({
      ...cvData,
      skills: cvData.skills.filter((s) => s !== skill),
    });

  const onKey = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addSkill();
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKey}
          onBlur={addSkill}
          className="input-field"
          placeholder="Type a skill and press Enter (e.g. React, MongoDB)"
        />
        <button onClick={addSkill} className="btn-primary">
          Add
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {cvData.skills.length === 0 && (
          <p className="text-sm text-slate-500">No skills added yet.</p>
        )}
        {cvData.skills.map((s, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-2 rounded-full bg-indigo-100 px-3 py-1 text-sm text-indigo-800"
          >
            {s}
            <button
              type="button"
              onClick={() => remove(s)}
              className="text-indigo-600 hover:text-indigo-900"
              aria-label={`Remove ${s}`}
            >
              ×
            </button>
          </span>
        ))}
      </div>
    </div>
  );
};

export default Skills;