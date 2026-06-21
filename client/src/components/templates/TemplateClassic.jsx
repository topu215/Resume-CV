const Section = ({ title, children }) => (
  <section className="mb-5">
    <h3 className="font-serif text-lg font-bold uppercase tracking-wider text-slate-800 border-b border-slate-300 pb-1 mb-3">
      {title}
    </h3>
    {children}
  </section>
);

const TemplateClassic = ({ cvData }) => {
  const { personalInfo, experience, education, skills, projects, certifications } =
    cvData || {};

  return (
    <div className="bg-white text-slate-800 font-serif w-a4 min-h-a4 p-10 leading-relaxed">
      <header className="bg-[#0a1f44] text-white -m-10 mb-6 px-10 py-8">
        <h1 className="text-3xl font-bold tracking-wide">
          {personalInfo?.name || 'Your Name'}
        </h1>
        <p className="mt-2 text-sm text-slate-200">
          {personalInfo?.address}
        </p>
        <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-slate-200">
          {personalInfo?.email && <span>📧 {personalInfo.email}</span>}
          {personalInfo?.phone && <span>📱 {personalInfo.phone}</span>}
          {personalInfo?.linkedin && <span>🔗 {personalInfo.linkedin}</span>}
          {personalInfo?.github && <span>💻 {personalInfo.github}</span>}
        </div>
      </header>

      {personalInfo?.summary && (
        <Section title="Professional Summary">
          <p className="text-sm text-slate-700 whitespace-pre-line">
            {personalInfo.summary}
          </p>
        </Section>
      )}

      <div className="grid grid-cols-3 gap-6">
        <aside className="col-span-1 space-y-5">
          {skills?.length > 0 && (
            <Section title="Skills">
              <ul className="list-disc pl-5 text-sm space-y-1">
                {skills.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            </Section>
          )}

          {education?.length > 0 && (
            <Section title="Education">
              {education.map((e, i) => (
                <div key={i} className="mb-3 text-sm">
                  <p className="font-semibold">{e.degree}</p>
                  <p className="italic">{e.institution}</p>
                  <p className="text-xs text-slate-600">
                    {e.year} {e.cgpa && `· CGPA ${e.cgpa}`}
                  </p>
                </div>
              ))}
            </Section>
          )}

          {certifications?.length > 0 && (
            <Section title="Certifications">
              {certifications.map((c, i) => (
                <div key={i} className="mb-2 text-sm">
                  <p className="font-semibold">{c.name}</p>
                  <p className="text-xs text-slate-600">
                    {c.issuer} {c.year && `· ${c.year}`}
                  </p>
                </div>
              ))}
            </Section>
          )}
        </aside>

        <main className="col-span-2 space-y-5">
          {experience?.length > 0 && (
            <Section title="Work Experience">
              {experience.map((e, i) => (
                <div key={i} className="mb-4 text-sm">
                  <div className="flex flex-wrap items-baseline justify-between">
                    <p className="font-semibold">{e.role}</p>
                    <span className="text-xs text-slate-600">{e.duration}</span>
                  </div>
                  <p className="italic text-slate-700">{e.company}</p>
                  {e.description && (
                    <p className="mt-1 whitespace-pre-line text-slate-700">
                      {e.description}
                    </p>
                  )}
                </div>
              ))}
            </Section>
          )}

          {projects?.length > 0 && (
            <Section title="Projects">
              {projects.map((p, i) => (
                <div key={i} className="mb-3 text-sm">
                  <div className="flex flex-wrap items-baseline justify-between">
                    <p className="font-semibold">{p.title}</p>
                    {p.githubLink && (
                      <span className="text-xs text-blue-700">
                        {p.githubLink}
                      </span>
                    )}
                  </div>
                  {p.techStack && (
                    <p className="text-xs italic text-slate-600">
                      {p.techStack}
                    </p>
                  )}
                  {p.description && (
                    <p className="mt-1 text-slate-700 whitespace-pre-line">
                      {p.description}
                    </p>
                  )}
                </div>
              ))}
            </Section>
          )}
        </main>
      </div>
    </div>
  );
};

export default TemplateClassic;