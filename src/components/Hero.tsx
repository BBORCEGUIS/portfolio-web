"use client";

import { useEffect, useRef } from "react";
import { portfolioData } from "@/data/portfolioData";

export default function Hero() {
  const { personalInfo } = portfolioData;
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Particle animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    const particles: { x: number; y: number; vx: number; vy: number; size: number; opacity: number }[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener("resize", resize);

    // Create particles
    for (let i = 0; i < 50; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.5 + 0.1,
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(139, 92, 246, ${p.opacity})`;
        ctx.fill();

        // Connect nearby particles
        particles.slice(i + 1).forEach((p2) => {
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(139, 92, 246, ${0.08 * (1 - dist / 150)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section id="hero" className="relative flex min-h-svh items-center justify-center overflow-hidden pt-20 pb-7 sm:pt-28 sm:pb-12">
      {/* Particle canvas */}
      <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 h-full w-full" />

      {/* Gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />
      <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-pink-500/5 rounded-full blur-3xl animate-float" style={{ animationDelay: "4s" }} />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Status badge */}
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 reveal sm:mb-7">
          <span className="status-pulse" />
          <span className="text-sm text-zinc-400">Disponible para oportunidades</span>
        </div>

        {/* Main heading */}
        <h1 className="mb-4 text-4xl font-bold tracking-tight reveal reveal-delay-1 sm:text-7xl lg:text-8xl">
          <span className="text-zinc-300">Hola, soy </span>
          <span className="text-gradient">Bruberky</span>
        </h1>

        <h2 className="mb-3 text-lg font-medium text-zinc-300 reveal reveal-delay-2 sm:text-2xl">
          {personalInfo.title}
        </h2>

        <p className="mx-auto mb-7 max-w-2xl text-sm leading-relaxed text-zinc-400 reveal reveal-delay-3 sm:mb-9 sm:text-lg">
          {personalInfo.profileSummary}
        </p>

        {/* Stats row */}
        <div className="mx-auto mb-7 grid max-w-xs grid-cols-2 gap-4 reveal reveal-delay-3 sm:mb-9 sm:gap-8">
          {[
            { value: "2+", label: "Años de experiencia" },
            { value: portfolioData.projects.length, label: "Proyectos destacados" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-gradient-warm">{stat.value}</div>
              <div className="mt-1 text-xs text-zinc-400 sm:text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* CTA buttons */}
        <div className="mx-auto grid w-full max-w-sm gap-3 reveal reveal-delay-4 min-[380px]:grid-cols-2">
          <a
            href={`mailto:${personalInfo.email}`}
            className="group relative isolate flex min-h-12 items-center justify-center rounded-xl bg-linear-to-r from-violet-600 to-cyan-600 px-4 py-3 text-sm font-medium text-white transition-shadow hover:shadow-lg hover:shadow-violet-500/25 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
          >
            <span className="relative z-10">Contactarme</span>
            <span aria-hidden="true" className="absolute inset-0 rounded-xl bg-linear-to-r from-violet-500 to-cyan-500 opacity-0 transition-opacity group-hover:opacity-100" />
          </a>
          <a
            href="#experience"
            className="flex min-h-12 items-center justify-center rounded-xl border border-zinc-700 px-4 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-violet-400/60 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-300"
          >
            Ver experiencia
          </a>
        </div>

        {/* Location */}
        <div className="mt-5 flex items-center justify-center gap-2 text-sm text-zinc-400 reveal reveal-delay-4 sm:mt-6">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
          </svg>
          {personalInfo.location}
        </div>
        <a
          href="#projects"
          className="mx-auto mt-7 inline-flex min-h-11 items-center gap-3 rounded-full px-3 text-sm font-medium text-zinc-300 transition-colors hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300 sm:mt-9"
        >
          <span aria-hidden="true" className="grid size-8 place-items-center rounded-full border border-zinc-700 bg-white/5">
            <span className="mb-0.5 size-2 rotate-45 border-r border-b border-current" />
          </span>
          Explorar proyectos
        </a>
      </div>
    </section>
  );
}
