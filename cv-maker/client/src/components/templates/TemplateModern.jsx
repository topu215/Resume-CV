const dotColors = [
  'bg-indigo-500',
  'bg-purple-500',
  'bg-pink-500',
  'bg-emerald-500',
  'bg-amber-500',
  'bg-sky-500',
];

const TemplateModern = ({ cvData }) => {
  const { personalInfo, experience, education, skills, projects, certifications } =
    cvData || {};

  return (
    <div className="bg-white text-slate-800 w-a4 min-h-a4 leading-relaxed">
      <header className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-10 py-8">
        <div className="flex items-center gap-5">
          {personalInfo?.photoUrl && (
            <img
              src={personalInfo.photoUrl}
              alt="profile"
              className="h-20 w-20 rounded-full object-cover ring-4 ring-white/30"
              crossOrigin="anonymous"
            />
          )}
          <div>
            <h1 className="text-3xl font-bold">
              {personalInfo?.name || 'Your Name'}
            </h1>
            <p className="mt-1 text-sm text-indigo-100">
              {personalInfo?.address}
            </p>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-4 text-xs text-indigo-100">
          {personalInfo?.email && <span>📧 {personalInfo.email}</span>}
          {personalInfo?.phone && <span>📱 {personalInfo.phone}</span>}
          {personalInfo?.linkedin && <span>🔗 {personalInfo.linkedin}</span>}
          {personalInfo?.github && <span>💻 {personalInfo.github}</span>}
        </div>
      </header>

      <div className="px-10 py-8 space-y-6">
        {personalInfo?.summary && (
          <section>
            <h3 className="text-lg font-semibold text-slate-900 border-l-4 border-indigo-500 pl-3 mb-2">
              Profile
            </h3>
            <p className="text-sm text-slate-700 whitespace-pre-line">
              {personalInfo.summary}
            </p>
          </section>
        )}

        {experience?.length > 0 && (
          <section>
            <h3 className="text-lg font-semibold text-slate-900 border-l-4 border-indigo-500 pl-3 mb-4">
              Experience
            </h3>
            <div className="relative pl-6 border-l-2 border-indigo-200 space-y-5">
              {experience.map((e, i) => (
                <div key={i} className="relative">
                  <span className="absolute -left-[31px] top-1 h-3 w-3 rounded-full bg-indigo-500 ring-4 ring-white" />
                  <div className="flex flex-wrap items-baseline justify-between">
                    <p className="font-semibold">{e.role}</p>
                    <span className="text-xs text-slate-500">{e.duration}</span>
                  </div>
                  <p className="text-sm italic text-slate-700">{e.company}</p>
                  {e.description && (
                    <p className="mt-1 text-sm text-slate-700 whitespace-pre-line">
                      {e.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {skills?.length > 0 && (
          <section>
            <h3 className="text-lg font-semibold text-slate-900 border-l-4 border-indigo-500 pl-3 mb-3">
              Skills
            </h3>
            <div className="flex flex-wrap gap-2">
              {skills.map((s, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700"
                >
                  <span className={`h-2 w-2 rounded-full ${dotColors[i % dotColors.length]}`} />
                  {s}
                </span>
              ))}
            </div>
          </section>
        )}

        {education?.length > 0 && (
          <section>
            <h3 className="text-lg font-semibold text-slate-900 border-l-4 border-indigo-500 pl-3 mb-3">
              Education
            </h3>
            <div className="space-y-3">
              {education.map((e, i) => (
                <div key={i} className="flex flex-wrap justify-between text-sm">
                  <div>
                    <p className="font-semibold">{e.degree}</p>
                    <p className="italic text-slate-700">{e.institution}</p>
                  </div>
                  <div className="text-right text-xs text-slate-600">
                    <p>{e.year}</p>
                    {e.cgpa && <p>CGPA: {e.cgpa}</p>}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {projects?.length > 0 && (
          <section>
            <h3 className="text-lg font-semibold text-slate-900 border-l-4 border-indigo-500 pl-3 mb-3">
              Projects
            </h3>
            <div className="space-y-3">
              {projects.map((p, i) => (
                <div key={i} className="text-sm">
                  <div className="flex flex-wrap justify-between">
                    <p className="font-semibold">{p.title}</p>
                    {p.githubLink && (
                      <span className="text-xs text-indigo-600">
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
            </div>
          </section>
        )}

        {certifications?.length > 0 && (
          <section>
            <h3 className="text-lg font-semibold text-slate-900 border-l-4 border-indigo-500 pl-3 mb-3">
              Certifications
            </h3>
            <ul className="space-y-1 text-sm">
              {certifications.map((c, i) => (
                <li key={i} className="flex justify-between">
                  <span>
                    <span className="font-semibold">{c.name}</span>
                    <span className="text-slate-600"> · {c.issuer}</span>
                  </span>
                  <span className="text-xs text-slate-500">{c.year}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
};

export default TemplateModern;