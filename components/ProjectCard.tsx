import React from 'react';
import { SystemWork } from '../types';

/**
 * One project as a case-study row:
 * name + role on top, problem / what I did / result on the left, features on the right, tech at the bottom.
 * The confidentiality note is shown once above the list (Home.tsx), not on every card.
 */
export const ProjectCard: React.FC<{ project: SystemWork }> = ({ project }) => {
  return (
    <article className="glass rounded-3xl p-6 sm:p-8 md:p-10 transition-[translate,border-color] duration-300 hover:-translate-y-0.5 hover:border-accent/40">
      <header className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-8">
        <div className="min-w-0">
          <h3 className="text-2xl md:text-3xl font-semibold tracking-tight text-ink text-balance">{project.name}</h3>
          {project.role && <p className="mt-2 text-sm text-accent-soft">{project.role}</p>}
        </div>
        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start shrink-0 min-h-11 px-4 rounded-full border border-line text-sm text-ink hover:border-accent/50 hover:text-accent-soft transition-colors"
          >
            Visit live site
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"/></svg>
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        )}
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] gap-8 lg:gap-12">
        <div className="space-y-6">
          {(project.objective || project.overview) && (
            <div>
              <h4 className="text-sm font-medium text-muted mb-2">The problem</h4>
              <p className="text-base text-neutral-200 leading-relaxed">{project.objective || project.overview}</p>
            </div>
          )}
          {project.contribution && (
            <div>
              <h4 className="text-sm font-medium text-muted mb-2">What I did</h4>
              <p className="text-base text-neutral-300 leading-relaxed">{project.contribution}</p>
            </div>
          )}
          {project.impact && (
            <div className="border-l-2 border-accent/60 pl-4">
              <h4 className="text-sm font-medium text-muted mb-1">Result</h4>
              <p className="text-base text-neutral-200 leading-relaxed">{project.impact}</p>
            </div>
          )}
        </div>

        {project.features && project.features.length > 0 && (
          <div>
            <h4 className="text-sm font-medium text-muted mb-3">Features</h4>
            <ul className="space-y-2.5">
              {project.features.slice(0, 6).map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm text-neutral-300 leading-relaxed">
                  <span className="mt-2.5 h-px w-3 shrink-0 bg-accent" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {project.technologies && project.technologies.length > 0 && (
        <footer className="mt-8 pt-6 border-t border-line">
          <h4 className="sr-only">Technologies</h4>
          <ul className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <li key={tech} className="px-3 py-1 rounded-md border border-line bg-surface text-xs mono text-neutral-300">{tech}</li>
            ))}
          </ul>
        </footer>
      )}
    </article>
  );
};
