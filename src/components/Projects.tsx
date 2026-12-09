import { portfolioData } from "@/data/portfolioData";

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="relative scroll-mt-16 py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-6">
        <header className="mb-10 sm:mb-12">
          <h2 id="projects-title" className="text-3xl font-bold text-white sm:text-4xl">
            Proyectos
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base">
            Casos de desarrollo para automatizar tareas, facilitar la consulta de datos y mejorar el control de las operaciones.
          </p>
        </header>

        <div className="grid gap-5 md:grid-cols-2">
          {portfolioData.projects.map((project, index) => {
            const featured = index === 0;

            return (
              <article
                key={project.id}
                id={project.id}
                aria-labelledby={`${project.id}-title`}
                className={`glass flex min-w-0 scroll-mt-24 flex-col rounded-2xl p-5 sm:p-8 ${featured ? "md:col-span-2" : ""}`}
              >
                <div className={featured ? "grid gap-6 md:grid-cols-2 md:gap-10" : "space-y-6"}>
                  <header>
                    <p className="mb-2 text-xs font-medium tracking-wide text-violet-300">{project.role}</p>
                    <h3 id={`${project.id}-title`} className="text-xl font-semibold text-white sm:text-2xl">
                      {project.name}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-300">{project.problem}</p>
                  </header>

                  <div>
                    <h4 className="mb-2 text-sm font-semibold text-white">Funcionalidades implementadas</h4>
                    <ul className="list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-zinc-300 marker:text-cyan-300">
                      {project.features.map((feature) => <li key={feature}>{feature}</li>)}
                    </ul>
                  </div>
                </div>

                {project.flow && (
                  <div className="mt-6 rounded-xl border border-violet-400/15 bg-violet-400/5 p-4 sm:p-5">
                    <h4 className="mb-3 text-sm font-semibold text-zinc-100">Flujo de datos</h4>
                    <ol className="grid gap-6 sm:grid-cols-3 sm:gap-8">
                      {project.flow.map((step, stepIndex, steps) => (
                        <li key={step.name} className="relative flex min-w-0 flex-col justify-center rounded-lg border border-white/10 bg-zinc-950/55 p-3">
                          <span className="text-sm font-semibold text-violet-200">{step.name}</span>
                          <span className="mt-1 text-xs leading-relaxed text-zinc-300">{step.detail}</span>
                          {stepIndex < steps.length - 1 && (
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute -bottom-4 left-1/2 size-2 -translate-x-1/2 rotate-45 border-r border-b border-violet-400/75 sm:top-1/2 sm:-right-5 sm:bottom-auto sm:left-auto sm:translate-x-0 sm:-translate-y-1/2 sm:-rotate-45"
                            />
                          )}
                        </li>
                      ))}
                    </ol>
                  </div>
                )}

                <div className="mt-auto pt-6">
                  <div className="rounded-lg border-l-2 border-cyan-400/60 bg-cyan-400/5 px-4 py-3">
                    <h4 className="text-sm font-semibold text-cyan-200">Impacto operativo</h4>
                    <p className="mt-1 text-sm leading-relaxed text-zinc-200">{project.impact}</p>
                  </div>

                  <ul aria-label="Tecnologías" className="mt-4 flex flex-wrap gap-2">
                    {project.stack.map((technology) => (
                      <li key={technology} className="rounded-full border border-zinc-700 bg-zinc-800/60 px-2.5 py-1 text-xs text-zinc-200">
                        {technology}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
