export function Footer() {
  return (
    <footer className="border-t border-dracula-line/40 mt-24">
      <div className="max-w-5xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-3">
        <span className="font-mono text-xs text-dracula-comment/60">
          © {new Date().getFullYear()} Alcides Bezerra
        </span>
        <div className="flex items-center gap-5">
          <a
            href="https://github.com/alcidesbsilvaneto"
            target="_blank"
            rel="noopener noreferrer"
            className="text-dracula-comment/60 hover:text-dracula-cyan transition-colors text-xs font-mono"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/alcides-bezerra-9b8111197/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-dracula-comment/60 hover:text-dracula-cyan transition-colors text-xs font-mono"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
