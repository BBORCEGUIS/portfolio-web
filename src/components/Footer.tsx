export default function Footer() {
  return (
    <footer className="relative border-t border-slate-200 py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <a href="#hero" className="font-mono text-sm text-violet-800 hover:text-violet-800 transition-colors">
          ~/bborceguis_
        </a>
        <p className="text-xs text-slate-600">
          &copy; {new Date().getFullYear()} Bruberky Borcegu&iacute;s. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
