import Image from "next/image";
import heroArtwork from "@/assets/portfolio-glass.webp";
import { portfolioData } from "@/data/portfolioData";

export default function Hero() {
  const { personalInfo, projects } = portfolioData;

  return (
    <section id="hero" aria-labelledby="hero-title" className="relative isolate overflow-hidden border-b border-white/10">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_78%_24%,#1c1a33_0%,transparent_56%)]" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-9 py-12 sm:gap-12 sm:py-16 md:grid-cols-[1.05fr_1fr] md:gap-8 lg:gap-14 lg:py-[clamp(3.5rem,8vh,6rem)]">
          <div className="min-w-0">
            <p className="mb-5 text-xs font-medium tracking-[0.16em] text-indigo-200 uppercase">
              {personalInfo.title}
            </p>
            <h1
              id="hero-title"
              className="max-w-[11ch] text-[clamp(2.8rem,7vw,5.4rem)] leading-[0.97] font-semibold tracking-[-0.075em] text-[#f5f3f9]"
            >
              {personalInfo.shortName}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#b2b1c1] sm:text-xl">
              Desarrollo interfaces web, integro APIs y automatizo reportes para facilitar el trabajo de los equipos de operaciones.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3 sm:mt-9">
              <a
                href="#projects"
                className="inline-flex min-h-12 items-center gap-3 rounded-lg bg-[#c2b8ff] px-5 py-3 text-sm font-semibold text-[#16142a] transition-colors hover:bg-[#d9d2ff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-200"
              >
                Ver proyectos
                <span aria-hidden="true" className="text-base leading-none">↘</span>
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex min-h-12 items-center rounded-lg border border-white/15 px-5 py-3 text-sm font-semibold text-zinc-200 transition-colors hover:border-indigo-300/70 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-200"
              >
                Contactarme
              </a>
            </div>
          </div>

          <div className="relative aspect-[6/5] min-w-0 overflow-hidden rounded-2xl border border-indigo-200/15 bg-[#0d0f1a] sm:aspect-[7/5] lg:aspect-[6/5]">
            <Image
              src={heroArtwork}
              alt=""
              fill
              sizes="(min-width: 1280px) 540px, (min-width: 1024px) 44vw, 92vw"
              fetchPriority="high"
              className="object-cover object-center"
            />
          </div>
        </div>

        <dl className="grid divide-y divide-white/10 border-t border-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="py-4 sm:py-5">
            <dt className="text-xs font-medium text-zinc-400">Ubicación</dt>
            <dd className="mt-1 text-sm font-semibold text-zinc-100">Caracas, Venezuela</dd>
          </div>
          <div className="py-4 sm:py-5 sm:pl-6 lg:pl-8">
            <dt className="text-xs font-medium text-zinc-400">Proyectos</dt>
            <dd className="mt-1 text-sm font-semibold text-zinc-100">{projects.length} casos de estudio</dd>
          </div>
          <div className="py-4 sm:py-5 sm:pl-6 lg:pl-8">
            <dt className="text-xs font-medium text-zinc-400">Stack principal</dt>
            <dd className="mt-1 text-sm font-semibold text-zinc-100">React · TypeScript · SQL Server</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
