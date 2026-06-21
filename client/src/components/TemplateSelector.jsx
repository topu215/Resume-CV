import { useCV } from '../context/CVContext.jsx';

const templates = [
  {
    id: 'classic',
    name: 'Classic',
    description: 'Two-column, navy header, serif style.',
    swatch: 'bg-[#0a1f44] text-white',
  },
  {
    id: 'modern',
    name: 'Modern',
    description: 'Gradient header, timeline experience, badge skills.',
    swatch: 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white',
  },
  {
    id: 'minimal',
    name: 'Minimal',
    description: 'Single column, mono labels, ATS-friendly.',
    swatch: 'bg-white border border-slate-300 text-slate-800',
  },
];

const TemplateSelector = () => {
  const { selectedTemplate, setSelectedTemplate } = useCV();

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      {templates.map((t) => {
        const active = selectedTemplate === t.id;
        return (
          <button
            key={t.id}
            type="button"
            onClick={() => setSelectedTemplate(t.id)}
            className={`group rounded-xl border-2 p-3 text-left transition ${
              active
                ? 'border-indigo-600 ring-2 ring-indigo-200'
                : 'border-slate-200 hover:border-slate-300'
            }`}
          >
            <div
              className={`mb-3 flex h-24 items-end rounded-md p-3 text-xs font-semibold ${t.swatch}`}
            >
              <div>
                <div className="text-base">Aa</div>
                <div className="mt-1 h-1 w-12 bg-current opacity-70" />
                <div className="mt-1 h-1 w-8 bg-current opacity-50" />
              </div>
            </div>
            <p className="text-sm font-semibold text-slate-800">{t.name}</p>
            <p className="text-xs text-slate-500">{t.description}</p>
          </button>
        );
      })}
    </div>
  );
};

export default TemplateSelector;