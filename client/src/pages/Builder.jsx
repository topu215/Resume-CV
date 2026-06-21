import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';

import { useCV } from '../context/CVContext.jsx';
import api from '../utils/api';
import { downloadCVAsPDF } from '../utils/downloadPDF.js';

import PersonalInfo from '../components/FormSections/PersonalInfo.jsx';
import WorkExperience from '../components/FormSections/WorkExperience.jsx';
import Education from '../components/FormSections/Education.jsx';
import Skills from '../components/FormSections/Skills.jsx';
import Projects from '../components/FormSections/Projects.jsx';
import Certifications from '../components/FormSections/Certifications.jsx';
import TemplateSelector from '../components/TemplateSelector.jsx';
import CVPreview from '../components/CVPreview.jsx';

const STEPS = [
  { id: 1, label: 'Personal', Component: PersonalInfo },
  { id: 2, label: 'Experience', Component: WorkExperience },
  { id: 3, label: 'Education', Component: Education },
  { id: 4, label: 'Skills', Component: Skills },
  { id: 5, label: 'Projects', Component: Projects },
  { id: 6, label: 'Certifications', Component: Certifications },
];

const validatePersonal = (info) => {
  const errors = {};
  if (!info?.name?.trim()) errors.name = true;
  if (!info?.email?.trim()) errors.email = true;
  return errors;
};

const Builder = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    cvData,
    setCvData,
    replaceCvData,
    selectedTemplate,
    setSelectedTemplate,
    currentId,
    setCurrentId,
    resetCV,
    saveDraft,
  } = useCV();

  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [loadingCV, setLoadingCV] = useState(false);
  const [mobileTab, setMobileTab] = useState('form');
  const [showTemplates, setShowTemplates] = useState(false);

  const ActiveStep = useMemo(
    () => STEPS[step - 1].Component,
    [step]
  );

  useEffect(() => {
    const load = async () => {
      if (!id) return;
      setLoadingCV(true);
      try {
        const { data } = await api.get(`/cv/${id}`);
        replaceCvData(data);
        setSelectedTemplate(data.templateId || 'modern');
        setCurrentId(data._id);
      } catch (err) {
        toast.error(err.response?.data?.message || 'Failed to load CV');
        navigate('/builder');
      } finally {
        setLoadingCV(false);
      }
    };
    load();
  }, [id]);

  const next = () => {
    if (step === 1) {
      const errs = validatePersonal(cvData.personalInfo);
      setErrors(errs);
      if (Object.keys(errs).length) {
        toast.error('Please fill required fields');
        return;
      }
    }
    if (step < STEPS.length) setStep(step + 1);
  };

  const prev = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const payload = { ...cvData, templateId: selectedTemplate };
      if (currentId) {
        const { data } = await api.put(`/cv/${currentId}`, payload);
        setCurrentId(data._id);
      } else {
        const { data } = await api.post('/cv', payload);
        setCurrentId(data._id);
      }
      saveDraft();
      toast.success('CV saved');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save CV');
    } finally {
      setSaving(false);
    }
  };

  const handleDownload = async () => {
    if (downloading) return;
    setDownloading(true);
    try {
      const info = cvData.personalInfo || {};
      const first = (info.name || 'cv').trim().split(/\s+/)[0] || 'cv';
      const last = info.name?.trim().split(/\s+/).slice(-1)[0] || '';
      const name = [first, last].filter(Boolean).join('_') || 'cv';
      await downloadCVAsPDF('cv-preview-render', `${name}_CV.pdf`);
      toast.success('PDF download started');
    } catch (err) {
      toast.error('Failed to generate PDF');
    } finally {
      setDownloading(false);
    }
  };

  const handleNew = () => {
    resetCV();
    setStep(1);
    navigate('/builder');
  };

  if (loadingCV) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-500 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">CV Builder</h1>
          <p className="text-sm text-slate-500">
            Fill the steps on the left, watch your CV update in real-time.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setShowTemplates((s) => !s)}
            className="btn-secondary"
          >
            {showTemplates ? 'Hide' : 'Choose'} Template
          </button>
          <button onClick={handleNew} className="btn-secondary">
            New
          </button>
          <button onClick={handleSave} disabled={saving} className="btn-primary">
            {saving ? 'Saving...' : 'Save CV'}
          </button>
          <button onClick={handleDownload} disabled={downloading} className="btn-primary">
            {downloading ? 'Preparing...' : 'Download PDF'}
          </button>
        </div>
      </div>

      {showTemplates && (
        <div className="mb-4 card">
          <p className="mb-3 text-sm font-semibold text-slate-700">
            Pick a template
          </p>
          <TemplateSelector />
        </div>
      )}

      <div className="mb-4 hidden sm:block">
        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
          <div
            className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all"
            style={{ width: `${(step / STEPS.length) * 100}%` }}
          />
        </div>
        <div className="mt-2 flex flex-wrap justify-between gap-2 text-xs text-slate-500">
          {STEPS.map((s) => (
            <button
              key={s.id}
              onClick={() => setStep(s.id)}
              className={`rounded px-2 py-1 ${
                step === s.id
                  ? 'bg-indigo-600 text-white'
                  : 'hover:bg-slate-100'
              }`}
            >
              {s.id}. {s.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-4 flex gap-2 sm:hidden">
        <button
          onClick={() => setMobileTab('form')}
          className={`flex-1 rounded-lg px-4 py-2 text-sm font-medium ${
            mobileTab === 'form'
              ? 'bg-indigo-600 text-white'
              : 'bg-white text-slate-600 border border-slate-200'
          }`}
        >
          Form
        </button>
        <button
          onClick={() => setMobileTab('preview')}
          className={`flex-1 rounded-lg px-4 py-2 text-sm font-medium ${
            mobileTab === 'preview'
              ? 'bg-indigo-600 text-white'
              : 'bg-white text-slate-600 border border-slate-200'
          }`}
        >
          Preview
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section
          className={`card ${mobileTab === 'form' ? 'block' : 'hidden'} lg:block`}
        >
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-wider text-indigo-600">
                Step {step} of {STEPS.length}
              </p>
              <h2 className="text-lg font-semibold text-slate-800">
                {STEPS[step - 1].label}
              </h2>
            </div>
          </div>

          <ActiveStep errors={errors} />

          <div className="mt-6 flex justify-between">
            <button
              onClick={prev}
              disabled={step === 1}
              className="btn-secondary disabled:opacity-50"
            >
              ← Previous
            </button>
            {step < STEPS.length ? (
              <button onClick={next} className="btn-primary">
                Next →
              </button>
            ) : (
              <button onClick={next} className="btn-primary" disabled>
                Done
              </button>
            )}
          </div>
        </section>

        <section
          className={`${mobileTab === 'preview' ? 'block' : 'hidden'} lg:block`}
        >
          <div className="card overflow-auto bg-slate-100">
            <CVPreview />
          </div>
        </section>
      </div>
    </div>
  );
};

export default Builder;