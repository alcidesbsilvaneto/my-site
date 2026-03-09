import { Link } from 'react-router-dom';
import { Badge } from '../components/ui/Badge';

const skills = [
  'Node.js', 'TypeScript', 'React', 'PostgreSQL',
  'Redis', 'Docker', 'Fastify', 'Prisma', 'REST', 'WebSockets',
];

export function Home() {
  return (
    <div className="max-w-5xl mx-auto px-6">
      {/* Hero */}
      <section className="min-h-[calc(100vh-56px)] flex flex-col justify-center py-20">
        <div className="max-w-2xl">
          <p className="font-mono text-xs text-dracula-pink tracking-[0.2em] uppercase mb-6">
            Full Stack Developer
          </p>
          <h1 className="text-5xl sm:text-6xl font-bold text-dracula-fg tracking-tight leading-[1.05] mb-6">
            Hi, I'm{' '}
            <span className="relative">
              <span className="text-dracula-purple">Alcides</span>
              <span className="absolute -bottom-1 left-0 right-0 h-px bg-dracula-purple/40" />
            </span>
          </h1>
          <p className="text-dracula-comment text-lg leading-relaxed mb-8 max-w-xl">
            Mobile developer at{' '}
            <a
              href="https://involves.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-dracula-cyan hover:text-dracula-fg transition-colors"
            >
              Involves
            </a>
            . I build APIs, mobile apps, web apps, services, and the occasional weird side project.
            Based in Caruaru, Pernambuco, Brazil.
          </p>

          <div className="flex flex-wrap gap-3 mb-12">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-dracula-purple text-dracula-bg text-sm font-medium rounded hover:bg-dracula-purple/85 transition-colors"
            >
              View Projects
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <Link
              to="/entertainment"
              className="inline-flex items-center gap-2 px-5 py-2.5 border border-dracula-comment/40 text-dracula-comment text-sm font-medium rounded hover:border-dracula-purple hover:text-dracula-fg transition-colors"
            >
              Other interests
            </Link>
          </div>

          {/* Social links + availability */}
          <div className="flex items-center gap-4 flex-wrap">
            <a
              href="https://github.com/alcidesbsilvaneto"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-dracula-comment hover:text-dracula-cyan transition-colors"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
              </svg>
              alcidesbsilvaneto
            </a>
            <a
              href="https://www.linkedin.com/in/alcides-bezerra-9b8111197/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-dracula-comment hover:text-dracula-cyan transition-colors"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              Alcides Bezerra
            </a>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-dracula-line/60 rounded-full">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-dracula-red opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-dracula-red"></span>
              </span>
              <span className="text-xs text-dracula-comment font-mono">currently unavailable for new opportunities</span>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-20 border-t border-dracula-line/40">
        <div className="grid sm:grid-cols-2 gap-12 items-start">
          <div>
            <span className="text-xs font-mono text-dracula-pink tracking-[0.2em] uppercase mb-4 block">
              About
            </span>
            <h2 className="text-2xl font-bold text-dracula-fg mb-4">A bit about me</h2>
            <div className="space-y-3 text-dracula-comment leading-relaxed text-sm">
              <p>
                I'm a full-stack developer from Caruaru, Pernambuco, currently working
                as a Mobile Developer at Involves. I focus on good mobile and backend architecture, Node.js APIs, and
                keeping systems from falling apart.
              </p>
              <p>
                I enjoy building across the stack, contributing to open source when
                inspiration strikes, and tinkering with tools that make the dev experience
                better — including a Neovim plugin or two.
              </p>
              <p>
                When not coding, I'm deep into PC hardware, gaming, or watching
                something with a suspiciously high rating on Letterboxd.
              </p>
            </div>
          </div>

          <div>
            <span className="text-xs font-mono text-dracula-pink tracking-[0.2em] uppercase mb-4 block">
              Stack
            </span>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <Badge key={skill}>{skill}</Badge>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quick nav cards */}
      <section className="py-20 border-t border-dracula-line/40">
        <div className="grid sm:grid-cols-2 gap-4">
          <Link
            to="/projects"
            className="group p-6 border border-dracula-line/40 rounded-lg hover:border-dracula-purple/60 transition-all duration-300 bg-dracula-line/10 hover:bg-dracula-line/20"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="p-2 border border-dracula-line/60 rounded-md">
                <svg className="w-5 h-5 text-dracula-purple" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
                </svg>
              </div>
              <svg className="w-4 h-4 text-dracula-comment/50 group-hover:text-dracula-purple group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
              </svg>
            </div>
            <h3 className="text-dracula-fg font-semibold mb-1">Projects</h3>
            <p className="text-dracula-comment text-sm">Things I've built — APIs, services, tools.</p>
          </Link>

          <Link
            to="/entertainment"
            className="group p-6 border border-dracula-line/40 rounded-lg hover:border-dracula-cyan/50 transition-all duration-300 bg-dracula-line/10 hover:bg-dracula-line/20"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="p-2 border border-dracula-line/60 rounded-md">
                <svg className="w-5 h-5 text-dracula-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.375 19.5h17.25m-17.25 0a1.125 1.125 0 01-1.125-1.125M3.375 19.5h1.5C5.496 19.5 6 18.996 6 18.375m-3.75 0V5.625m0 12.75v-1.5c0-.621.504-1.125 1.125-1.125m18.375 2.625V5.625m0 12.75c0 .621-.504 1.125-1.125 1.125m1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125m0 3.75h-1.5A1.125 1.125 0 0118 18.375M20.625 4.5H3.375m17.25 0c.621 0 1.125.504 1.125 1.125M20.625 4.5h-1.5C18.504 4.5 18 5.004 18 5.625m3.75 0v1.5c0 .621-.504 1.125-1.125 1.125M3.375 4.5c-.621 0-1.125.504-1.125 1.125M3.375 4.5h1.5C5.496 4.5 6 5.004 6 5.625m-3.75 0v1.5c0 .621.504 1.125 1.125 1.125m0 0h1.5m-1.5 0c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125m1.5-3.75C5.496 8.25 6 7.746 6 7.125v-1.5M4.875 8.25C5.496 8.25 6 8.754 6 9.375v1.5m0-5.25v5.25m0-5.25C6 5.004 6.504 4.5 7.125 4.5h9.75c.621 0 1.125.504 1.125 1.125m1.125 2.625h1.5m-1.5 0A1.125 1.125 0 0118 7.125v-1.5m1.125 2.625c-.621 0-1.125.504-1.125 1.125v1.5m2.625-2.625c.621 0 1.125.504 1.125 1.125v1.5c0 .621-.504 1.125-1.125 1.125M18 5.625v5.25M7.125 12h9.75m-9.75 0A1.125 1.125 0 016 10.875M7.125 12C6.504 12 6 12.504 6 13.125m0-2.25C6 11.496 5.496 12 4.875 12M18 10.875c0 .621-.504 1.125-1.125 1.125M18 10.875c0 .621.504 1.125 1.125 1.125m-2.25 0c.621 0 1.125.504 1.125 1.125m-12 5.25v-5.25m0 5.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125m-12 0v-1.5c0-.621-.504-1.125-1.125-1.125M17.625 18.375c0 .621-.504 1.125-1.125 1.125h-1.5m3.375-2.25v1.5c0 .621.504 1.125 1.125 1.125" />
                </svg>
              </div>
              <svg className="w-4 h-4 text-dracula-comment/50 group-hover:text-dracula-cyan group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
              </svg>
            </div>
            <h3 className="text-dracula-fg font-semibold mb-1">Entertainment</h3>
            <p className="text-dracula-comment text-sm">Movies, series, and games I've been into.</p>
          </Link>
        </div>
      </section>
    </div>
  );
}
