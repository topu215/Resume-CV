const Label = ({ children }) => (
  <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-slate-500 mb-2">
    {children}
  </h3>
);

const Hr = () => <hr className="my-3 border-slate-200" />;

const TemplateMinimal = ({ cvData }) => {
  const { personalInfo, experience, education, skills, projects, certifications } =
    cvData || {};

  return (
    <div className="bg-white text-slate-800 w-a4 min-h-a4 p-12 leading-relaxed font-sans">
      <header className="mb-6">
        <h1 className="text-3xl font-semibold tracking-tight">
          {personalInfo?.name || 'Your Name'}
        </h1>
        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600">
          {personalInfo?.email && <span>{personalInfo.email}</span>}
          {personalInfo?.phone && <span>{personalInfo.phone}</span>}
          {personalInfo?.address && <span>{personalInfo.address}</span>}
          {personalInfo?.linkedin && <span>{personalInfo.linkedin}</span>}
          {personalInfo?.github && <span>{personalInfo.github}</span>}
        </div>
      </header>

      {personalInfo?.summary && (
        <section className="mb-5">
          <Label>Summary</Label>
          <p className="text-sm text-slate-700 whitespace-pre-line">
            {personalInfo.summary}
          </p>
          <Hr />
        </section>
      )}

      {experience?.length > 0 && (
        <section className="mb-5">
          <Label>Experience</Label>
          <div className="space-y-4">
            {experience.map((e, i) => (
              <div key={i} className="text-sm">
                <div className="flex flex-wrap justify-between">
                  <p className="font-semibold">
                    {e.role} · <span className="font-normal">{e.company}</span>
                  </p>
                  <span className="text-xs text-slate-500">{e.duration}</span>
                </div>
                {e.description && (
                  <p className="mt-1 text-slate-700 whitespace-pre-line">
                    {e.description}
                  </p>
                )}
              </div>
            ))}
          </div>
          <Hr />
        </section>
      )}

      {education?.length > 0 && (
        <section className="mb-5">
          <Label>Education</Label>
          <div className="space-y-2">
            {education.map((e, i) => (
              <div key={i} className="flex flex-wrap justify-between text-sm">
                <div>
                  <p className="font-semibold">{e.degree}</p>
                  <p className="text-slate-700">{e.institution}</p>
                </div>
                <div className="text-right text-xs text-slate-600">
                  <p>{e.year}</p>
                  {e.cgpa && <p>CGPA: {e.cgpa}</p>}
                </div>
              </div>
            ))}
          </div>
          <Hr />
        </section>
      )}

      {skills?.length > 0 && (
        <section className="mb-5">
          <Label>Skills</Label>
          <p className="text-sm text-slate-700">
            {skills.join(' · ')}
          </p>
          <Hr />
        </section>
      )}

      {projects?.length > 0 && (
        <section className="mb-5">
          <Label>Projects</Label>
          <div className="space-y-3">
            {projects.map((p, i) => (
              <div key={i} className="text-sm">
                <div className="flex flex-wrap justify-between">
                  <p className="font-semibold">{p.title}</p>
                  {p.githubLink && (
                    <span className="text-xs text-slate-600">
                      {p.githubLink}
                    </span>
                  )}
                </div>
                {p.techStack && (
                  <p className="text-xs text-slate-500">{p.techStack}</p>
                )}
                {p.description && (
                  <p className="mt-1 text-slate-700 whitespace-pre-line">
                    {p.description}
                  </p>
                )}
              </div>
            ))}
          </div>
          <Hr />
        </section>
      )}

      {certifications?.length > 0 && (
        <section>
          <Label>Certifications</Label>
          <ul className="space-y-1 text-sm">
            {certifications.map((c, i) => (
              <li key={i} className="flex justify-between">
                <span>
                  {c.name} · <span className="text-slate-600">{c.issuer}</span>
                </span>
                <span className="text-xs text-slate-500">{c.year}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
};

export default TemplateMinimal;