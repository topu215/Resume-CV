import { createContext, useContext, useState, useCallback } from 'react';

const STORAGE_KEY = 'cv_draft';

const emptyCV = () => ({
  personalInfo: {
    name: '',
    email: '',
    phone: '',
    linkedin: '',
    github: '',
    address: '',
    summary: '',
    photoUrl: '',
  },
  experience: [],
  education: [],
  skills: [],
  projects: [],
  certifications: [],
});

const loadDraft = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyCV();
    return JSON.parse(raw);
  } catch (_e) {
    return emptyCV();
  }
};

const CVContext = createContext(null);

export const CVProvider = ({ children }) => {
  const [cvData, setCvData] = useState(loadDraft);
  const [selectedTemplate, setSelectedTemplate] = useState('modern');
  const [currentId, setCurrentId] = useState(null);

  const updatePersonalInfo = useCallback((field, value) => {
    setCvData((prev) => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, [field]: value },
    }));
  }, []);

  const replaceCvData = useCallback((data) => {
    setCvData({ ...emptyCV(), ...data });
  }, []);

  const resetCV = useCallback(() => {
    setCvData(emptyCV());
    setSelectedTemplate('modern');
    setCurrentId(null);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  const saveDraft = useCallback(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cvData));
  }, [cvData]);

  return (
    <CVContext.Provider
      value={{
        cvData,
        setCvData,
        replaceCvData,
        updatePersonalInfo,
        selectedTemplate,
        setSelectedTemplate,
        currentId,
        setCurrentId,
        resetCV,
        saveDraft,
      }}
    >
      {children}
    </CVContext.Provider>
  );
};

export const useCV = () => {
  const ctx = useContext(CVContext);
  if (!ctx) throw new Error('useCV must be used within CVProvider');
  return ctx;
};