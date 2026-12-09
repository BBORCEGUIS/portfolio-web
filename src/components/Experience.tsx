import { portfolioData } from "@/data/portfolioData";

export default function Experience() {
  return (
    <section id="experience" className="relative py-14 sm:py-20">
      <div className="max-w-4xl mx-auto px-6">
        <div className="mb-8 reveal">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">Experiencia</h2>
        </div>

        <div className="relative">
          <div className="timeline-line" />

          <div className="space-y-12">
            {portfolioData.experience.map((job, idx) => (
              <div key={job.company} className="relative pl-14 reveal">
                <div className={`timeline-dot ${idx === 0 ? "timeline-dot-active top-6" : "top-6"}`} />

                <div className="glass rounded-2xl p-6 sm:p-8">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-slate-900">{job.role}</h3>
                      <p className="text-violet-800 font-medium">{job.company}</p>
                    </div>
                    <span className="text-xs font-mono text-slate-600 bg-slate-100 px-3 py-1 rounded-full whitespace-nowrap self-start">
                      {job.period}
                    </span>
                  </div>

                  <ul className="space-y-2.5 mb-5">
                    {job.responsibilities.map((r) => (
                      <li key={r} className="flex items-start gap-2.5 text-sm text-slate-600">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-500/60 shrink-0" />
                        {r}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {job.skills.map((s) => (
                      <span key={s} className="px-3 py-1 text-xs font-medium rounded-full bg-violet-500/10 text-violet-800 border border-violet-500/20">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
