import { resume } from "@/data/resume";

export default function ResumePage() {
  return (
    <div className="min-h-[100dvh] bg-slate-50 text-slate-900">
      <main className="mx-auto max-w-2xl px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-[max(1rem,env(safe-area-inset-top))] sm:px-6 sm:pt-8">
        <header className="mb-8 sm:mb-10">
          <h1 className="text-2xl font-bold leading-tight tracking-tight text-slate-900 sm:text-3xl">
            {resume.name}
          </h1>
          <p className="mt-1 text-base text-slate-600 sm:text-lg">
            {resume.title}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <a
              href={`mailto:${resume.email}`}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg bg-indigo-600 px-4 py-3 text-sm font-medium text-white transition-colors active:bg-indigo-700 sm:min-h-0 sm:min-w-0"
              aria-label="Email"
            >
              Email
            </a>
            <a
              href={`tel:${resume.phone.replace(/\s/g, "")}`}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-medium text-slate-700 transition-colors active:bg-slate-50 sm:min-h-0 sm:min-w-0"
              aria-label="Call"
            >
              Call
            </a>
            <a
              href={resume.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-medium text-slate-700 transition-colors active:bg-slate-50 sm:min-h-0 sm:min-w-0"
              aria-label="LinkedIn"
            >
              LinkedIn
            </a>
            <a
              href={resume.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-medium text-slate-700 transition-colors active:bg-slate-50 sm:min-h-0 sm:min-w-0"
              aria-label="GitHub"
            >
              GitHub
            </a>
          </div>
        </header>

        <section className="mb-8 sm:mb-10">
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-indigo-600 sm:text-base">
            Summary
          </h2>
          <p className="text-base leading-relaxed text-slate-700 sm:text-lg [word-spacing:0.02em]">
            {resume.summary}
          </p>
        </section>

        <section className="mb-8 sm:mb-10">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-indigo-600 sm:text-base">
            Experience
          </h2>
          <div className="space-y-6">
            {resume.experience.map((job) => (
              <article
                key={`${job.company}-${job.role}`}
                className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
              >
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="text-base font-semibold text-slate-900 sm:text-lg">
                    {job.role}
                  </h3>
                  <span className="text-sm text-slate-500 sm:text-base">
                    {job.period}
                  </span>
                </div>
                <p className="mt-1 text-sm font-medium text-indigo-600 sm:text-base">
                  {job.company}
                </p>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-700 sm:text-base">
                  {job.bulletPoints.map((point) => (
                    <li key={point} className="flex gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="mb-8 sm:mb-10">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-indigo-600 sm:text-base">
            Skills
          </h2>
          <div className="flex flex-wrap gap-2">
            {resume.skills.map((skill) => (
              <span
                key={skill}
                className="inline-flex min-h-[40px] items-center rounded-lg bg-slate-200 px-3 py-2 text-sm font-medium text-slate-700 sm:min-h-0"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>

        <section className="mb-8 sm:mb-10">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-indigo-600 sm:text-base">
            Volunteering
          </h2>
          <div className="space-y-6">
            {resume.volunteering.map((vol) => (
              <article
                key={`${vol.organization}-${vol.role}`}
                className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
              >
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="text-base font-semibold text-slate-900 sm:text-lg">
                    {vol.role}
                  </h3>
                  <span className="text-sm text-slate-500 sm:text-base">
                    {vol.period}
                  </span>
                </div>
                <p className="mt-1 text-sm font-medium text-indigo-600 sm:text-base">
                  {vol.organization}
                </p>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-700 sm:text-base">
                  {vol.bulletPoints.map((point) => (
                    <li key={point} className="flex gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="mb-8 sm:mb-10">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-indigo-600 sm:text-base">
            Certifications
          </h2>
          <div className="space-y-4">
            {resume.certifications.map((cert) => (
              <article
                key={`${cert.name}-${cert.issuer}`}
                className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
              >
                <h3 className="text-base font-semibold text-slate-900 sm:text-lg">
                  {cert.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-indigo-600 sm:text-base">
                  {cert.issuer}
                </p>
                <div className="mt-2 flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-2">
                  <span className="text-sm text-slate-500 sm:text-base">
                    {cert.date}
                  </span>
                  {cert.credentialId && (
                    <span className="text-sm text-slate-500 sm:text-base">
                      • {cert.credentialId}
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-indigo-600 sm:text-base">
            Education
          </h2>
          <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
            <h3 className="text-base font-semibold text-slate-900 sm:text-lg">
              {resume.education.degree}
            </h3>
            <p className="mt-1 text-sm font-medium text-indigo-600 sm:text-base">
              {resume.education.school}
            </p>
            <p className="mt-1 text-sm text-slate-500 sm:text-base">
              {resume.education.period}
            </p>
          </article>
        </section>

        <footer className="mt-12 pt-6 text-center text-sm text-slate-500">
          <p>cv.aidenhovren.com</p>
        </footer>
      </main>
    </div>
  );
}
