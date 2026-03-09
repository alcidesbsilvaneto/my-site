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
            I build backend systems and web applications with Node.js. I care about
            clean APIs, good developer experience, and software that actually works.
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

          {/* Availability indicator */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-dracula-line/60 rounded-full">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-dracula-green opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-dracula-green"></span>
            </span>
            <span className="text-xs text-dracula-comment font-mono">open to new opportunities</span>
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
                I'm a full stack developer based in Brazil, focused on building
                robust backend systems and APIs with Node.js and TypeScript.
              </p>
              <p>
                I enjoy working across the stack — from database design and API
                architecture to React frontends — but the backend is where I feel
                most at home.
              </p>
              <p>
                Outside of code, I spend time watching films, playing games, and
                going down rabbit holes of all kinds. This site is a small window
                into that.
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
