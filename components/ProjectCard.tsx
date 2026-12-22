import React from 'react';
import { FeaturesDisclosure } from './ui/FeaturesDisclosure';
import { TechTags } from './ui/TechTags';
import { SystemWork } from '../types';
import { ProjectVisual, visualAlt } from './ProjectVisual';

/**
 * One project as a case-study row: a visual on one side, the story on the other.
 * Rows alternate sides (flip). The confidentiality note is shown once above the list (Home.tsx).
 */
export const ProjectCard: React.FC<{ project: SystemWork; flip?: boolean }> = ({ project, flip = false }) => {
  return (
    <article
      className={`group glass rounded-4xl overflow-hidden grid grid-cols-1 transition-[translate,border-color] duration-300 hover:-translate-y-0.5 hover:border-accent/35 ${
        flip ? 'lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]' : 'lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]'
      }`}
    >
      <div
        role="img"
        aria-label={visualAlt(project.id, project.name)}
        className={`relative min-h-72 lg:min-h-full flex items-center justify-center overflow-hidden px-6 py-10 bg-[radial-gradient(90%_80%_at_30%_20%,rgba(37,99,235,0.22),transparent_60%),#050505] ${
          flip ? 'lg:order-2' : ''
        }`}
      >
        <ProjectVisual id={project.id} name={project.name} />
      </div>

      <div className="p-6 sm:p-8 md:p-10">
        <h3 className="text-2xl md:text-3xl font-semibold tracking-tight text-ink text-balance">{project.name}</h3>
        {project.role && <p className="mt-2 mono text-sm text-accent-soft">{project.role}</p>}

        <dl className="mt-7 space-y-5">
          {(project.objective || project.overview) && (
            <div>
              <dt className="text-sm text-muted mb-1">The problem</dt>
              <dd className="text-base text-neutral-200 leading-relaxed">{project.objective || project.overview}</dd>
            </div>
          )}
          {project.contribution && (
            <div>
              <dt className="text-sm text-muted mb-1">What I did</dt>
              <dd className="text-base text-neutral-300 leading-relaxed">{project.contribution}</dd>
            </div>
          )}
          {project.impact && (
            <div className="border-l-2 border-accent/70 pl-4">
              <dt className="text-sm text-muted mb-1">Result</dt>
              <dd className="text-base text-neutral-200 leading-relaxed">{project.impact}</dd>
            </div>
          )}
        </dl>

        {project.features && project.features.length > 0 && (
          <FeaturesDisclosure features={project.features} className="mt-6" />
        )}

        {project.technologies && project.technologies.length > 0 && (
          <TechTags items={project.technologies} className="mt-6" />
        )}

        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 min-h-11 px-5 rounded-full border border-line text-sm text-ink hover:border-accent/50 hover:text-accent-soft transition-colors"
          >
            Visit live site
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9" /></svg>
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        )}
      </div>
    </article>
  );
};
