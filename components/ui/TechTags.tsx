import React from 'react';

/** Small mono tags listing a project's stack. */
export const TechTags: React.FC<{ items: string[]; className?: string }> = ({ items, className = '' }) => (
  <ul className={`flex flex-wrap gap-2 ${className}`} aria-label="Technologies">
    {items.map((tech) => (
      <li key={tech} className="px-2.5 py-1 rounded-md border border-line bg-surface text-xs mono text-neutral-300">{tech}</li>
    ))}
  </ul>
);
