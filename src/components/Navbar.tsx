"use client";

import { useState } from "react";
import Link from "next/link";
import { portfolioData } from "@/data/portfolioData";

const navLinks = [
  { label: "Proyectos", href: "#projects" },
  { label: "Experiencia", href: "#experience" },
  { label: "Habilidades", href: "#skills" },
  { label: "Educación", href: "#education" },
  { label: "Referencias", href: "#references" },
];

const focusOutline = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-200";
const navLinkClass = `text-sm text-zinc-300 transition-colors hover:text-white ${focusOutline}`;
const cvLinkClass = `inline-flex min-h-10 items-center rounded-lg border border-indigo-200/20 bg-indigo-200/5 px-3.5 text-sm font-semibold text-indigo-100 transition-colors hover:bg-indigo-200/15 ${focusOutline}`;

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0b0d15]/95 backdrop-blur-xl">
      <nav aria-label="Navegación principal" className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex min-h-16 items-center justify-between gap-4 lg:min-h-[4.5rem]">
          <a
            href="#hero"
            onClick={() => setMenuOpen(false)}
            className={`inline-flex shrink-0 items-center gap-2.5 rounded-sm font-semibold tracking-tight text-zinc-100 ${focusOutline}`}
          >
            <span aria-hidden="true" className="grid size-8 place-items-center rounded-lg border border-indigo-200/20 bg-indigo-200/10 font-mono text-xs font-semibold text-indigo-100">
              BB
            </span>
            {portfolioData.personalInfo.shortName}
          </a>

          <ul className="hidden items-center gap-4 lg:flex xl:gap-7">
            {navLinks.map((link) => (
              <li key={link.href}><a href={link.href} className={navLinkClass}>{link.label}</a></li>
            ))}
            <li><a href="#contact" className={navLinkClass}>Contacto</a></li>
            <li><Link href="/cv" className={cvLinkClass}>Currículum</Link></li>
          </ul>

          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="portfolio-menu"
            onClick={() => setMenuOpen((open) => !open)}
            className={`inline-flex min-h-11 items-center rounded-lg border border-white/15 px-3.5 text-sm text-zinc-200 lg:hidden ${focusOutline}`}
          >
            {menuOpen ? "Cerrar" : "Menú"}
          </button>
        </div>

        <div id="portfolio-menu" hidden={!menuOpen} className="border-t border-white/10 pb-5 pt-3 lg:hidden">
          <ul className="grid gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={() => setMenuOpen(false)} className={`block rounded-md px-2 py-2.5 ${navLinkClass}`}>{link.label}</a>
              </li>
            ))}
            <li><a href="#contact" onClick={() => setMenuOpen(false)} className={`block rounded-md px-2 py-2.5 ${navLinkClass}`}>Contacto</a></li>
            <li className="mt-1"><Link href="/cv" onClick={() => setMenuOpen(false)} className={cvLinkClass}>Currículum</Link></li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
