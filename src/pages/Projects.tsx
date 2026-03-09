import { useState } from 'react';
import { projects } from '../data/projects';
import { Badge } from '../components/ui/Badge';
import { SectionHeading } from '../components/ui/SectionHeading';

const statusConfig = {
  live: { label: 'Live', className: 'text-dracula-green' },
  wip: { label: 'WIP', className: 'text-dracula-orange' },
  archived: { label: 'Archived', className: 'text-dracula-comment' },
};

const categoryConfig = {
  work: { label: 'Work', color: 'text-dracula-purple', border: 'border-dracula-purple/40' },
  'open-source': { label: 'Open Source', color: 'text-dracula-cyan', border: 'border-dracula-cyan/40' },
  personal: { label: 'Personal', color: 'text-dracula-pink', border: 'border-dracula-pink/40' },
};

type Filter = 'all' | 'work' | 'open-source' | 'personal';

const filterLabels: Record<Filter, string> = {
  all: 'All',
  work: 'Work',
  'open-source': 'Open Source',
  personal: 'Personal',
};

function LockIcon() {
  return (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
    </svg>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<Filter>('all');

  const filtered = projects.filter(
    (p) => filter === 'all' || p.category === filter,
  );

  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <SectionHeading
        label="Work"
        title="Projects"
        description="Professional work, open source, and personal experiments. Private repos are described without a link — the work still happened."
      />

      {/* Filters */}
      <div className="flex gap-2 mb-10 flex-wrap">
        {(Object.keys(filterLabels) as Filter[]).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1 text-xs font-mono rounded border transition-colors ${
              filter === f
                ? 'border-dracula-purple/60 text-dracula-purple bg-dracula-purple/10'
                : 'border-dracula-line/60 text-dracula-comment hover:text-dracula-fg hover:border-dracula-comment'
            }`}
          >
            {filterLabels[f]}
          </button>
        ))}
      </div>

      {/* Projects grid */}
      <div className="grid gap-4">
        {filtered.map((project) => {
          const status = statusConfig[project.status];
          const category = categoryConfig[project.category];
          const isPrivate = !project.repo && !project.url;

          return (
            <article
              key={project.id}
              className="group p-6 border border-dracula-line/40 rounded-lg bg-dracula-line/10 hover:bg-dracula-line/20 hover:border-dracula-purple/40 transition-all duration-300"
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-3">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <h3 className="text-dracula-fg font-semibold text-base">{project.title}</h3>

                  {/* Category badge */}
                  <span className={`text-xs font-mono border px-1.5 py-0.5 rounded ${category.color} ${category.border} bg-transparent`}>
                    {category.label}
                  </span>

                  {/* Company */}
                  {project.company && (
                    <span className="text-xs font-mono text-dracula-comment/60">
                      @ {project.company}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-xs font-mono text-dracula-comment/60">{project.year}</span>
                  <span className={`text-xs font-mono ${status.className}`}>
                    {status.label}
                  </span>
                  <div className="flex gap-2">
                    {isPrivate ? (
                      <span
                        className="text-dracula-comment/30 cursor-default flex items-center gap-1 text-xs font-mono"
                        title="Private repository"
                      >
                        <LockIcon />
                        private
                      </span>
                    ) : (
                      <>
                        {project.repo && (
                          <a
                            href={project.repo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-dracula-comment/60 hover:text-dracula-cyan transition-colors"
                            aria-label="Repository"
                          >
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                              <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                            </svg>
                          </a>
                        )}
                        {project.url && (
                          <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-dracula-comment/60 hover:text-dracula-cyan transition-colors"
                            aria-label="Live site"
                          >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                            </svg>
                          </a>
                        )}
                      </>
                    )}
                  </div>
                </div>
              </div>

              <p className="text-dracula-comment text-sm leading-relaxed mb-4">{project.description}</p>

              <div className="flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <Badge key={t} variant="muted">{t}</Badge>
                ))}
              </div>
            </article>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-dracula-comment/50 font-mono text-sm">
          No projects found.
        </div>
      )}
    </div>
  );
}
