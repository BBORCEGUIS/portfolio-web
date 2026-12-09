import Image from "next/image";
import heroArtwork from "@/assets/portfolio-glass.webp";
import { portfolioData } from "@/data/portfolioData";
import { centerArtwork, followPointer } from "./pointerLight";

export default function Hero() {
  const { personalInfo, projects } = portfolioData;

  return (
    <section id="hero" aria-labelledby="hero-title" className="relative isolate overflow-hidden border-b border-slate-200">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 hero-wash" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-9 py-12 sm:gap-12 sm:py-16 md:grid-cols-[1.05fr_1fr] md:gap-8 lg:gap-14 lg:py-[clamp(3.5rem,8vh,6rem)]">
          <div className="hero-intro min-w-0 animate__animated animate__fadeIn">
            <p className="mb-5 text-xs font-medium tracking-[0.16em] text-indigo-800 uppercase">
              {personalInfo.title}
            </p>
            <h1
              id="hero-title"
              className="max-w-[11ch] text-[clamp(2.8rem,7vw,5.4rem)] leading-[0.97] font-semibold tracking-[-0.075em] text-slate-900"
            >
              {personalInfo.shortName}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-xl">
              Desarrollo interfaces web, integro APIs y automatizo reportes para facilitar el trabajo de los equipos de operaciones.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3 sm:mt-9">
              <a
                href="#projects"
                className="inline-flex min-h-12 items-center gap-3 rounded-lg bg-indigo-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-700"
              >
                Ver proyectos
                <span aria-hidden="true" className="text-base leading-none">↘</span>
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex min-h-12 items-center rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:border-indigo-300/70 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-700"
              >
                Contactarme
              </a>
            </div>
          </div>

          <div
            className="art-stage relative aspect-[6/5] min-w-0 sm:aspect-[7/5] lg:aspect-[6/5]"
            onPointerMove={followPointer}
            onPointerLeave={centerArtwork}
            onPointerCancel={centerArtwork}
          >
            <div className="art-panel absolute inset-0 overflow-hidden rounded-2xl border border-indigo-200 bg-indigo-50">
              <Image
                src={heroArtwork}
                alt=""
                fill
                sizes="(min-width: 1280px) 540px, (min-width: 1024px) 44vw, 92vw"
                fetchPriority="high"
                className="hero-art object-cover object-center"
              />
            </div>
          </div>
        </div>

        <dl className="grid divide-y divide-slate-200 border-t border-slate-200 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="py-4 sm:py-5">
            <dt className="text-xs font-medium text-slate-600">Ubicación</dt>
            <dd className="mt-1 text-sm font-semibold text-slate-900">Caracas, Venezuela</dd>
          </div>
          <div className="py-4 sm:py-5 sm:pl-6 lg:pl-8">
            <dt className="text-xs font-medium text-slate-600">Proyectos</dt>
            <dd className="mt-1 text-sm font-semibold text-slate-900">{projects.length} casos de estudio</dd>
          </div>
          <div className="py-4 sm:py-5 sm:pl-6 lg:pl-8">
            <dt className="text-xs font-medium text-slate-600">Stack principal</dt>
            <dd className="mt-1 text-sm font-semibold text-slate-900">React · TypeScript · SQL Server</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
