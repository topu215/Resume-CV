import { useCV } from '../context/CVContext.jsx';
import TemplateClassic from './templates/TemplateClassic.jsx';
import TemplateModern from './templates/TemplateModern.jsx';
import TemplateMinimal from './templates/TemplateMinimal.jsx';

const renderTemplate = (id, cvData) => {
  switch (id) {
    case 'classic':
      return <TemplateClassic cvData={cvData} />;
    case 'minimal':
      return <TemplateMinimal cvData={cvData} />;
    case 'modern':
    default:
      return <TemplateModern cvData={cvData} />;
  }
};

const CVPreview = () => {
  const { cvData, selectedTemplate } = useCV();
  return (
    <div className="flex justify-center">
      <div
        id="cv-preview-render"
        className="shadow-2xl"
        style={{ width: '794px' }}
      >
        {renderTemplate(selectedTemplate, cvData)}
      </div>
    </div>
  );
};

export default CVPreview;