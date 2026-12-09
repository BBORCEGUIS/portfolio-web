import { portfolioData } from "@/data/portfolioData";

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="relative py-24 sm:py-32">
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
                className={`glass flex scroll-mt-24 flex-col rounded-2xl p-6 sm:p-8 ${featured ? "md:col-span-2" : ""}`}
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
