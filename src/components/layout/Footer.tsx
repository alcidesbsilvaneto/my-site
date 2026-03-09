export function Footer() {
  return (
    <footer className="border-t border-white/5 mt-24">
      <div className="max-w-5xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-3">
        <span className="font-mono text-xs text-white/20">
          © {new Date().getFullYear()} Alcides Bezerra
        </span>
        <div className="flex items-center gap-5">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/20 hover:text-white/60 transition-colors text-xs font-mono"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/20 hover:text-white/60 transition-colors text-xs font-mono"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
