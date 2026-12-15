import React from 'react';

interface SectionHeaderProps {
  title: string;
  /** Optional one-line intro under the heading */
  intro?: string;
  className?: string;
}

/**
 * Section heading: a real, readable h2, left-aligned on the content edge,
 * with the theme's blue line fading out underneath.
 */
export const SectionHeader: React.FC<SectionHeaderProps> = ({ title, intro, className = '' }) => {
  return (
    <header className={`mb-12 md:mb-16 ${className}`}>
      <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-ink text-balance">
        {title}
      </h2>
      {intro && (
        <p className="mt-4 max-w-2xl text-lg text-muted leading-relaxed">{intro}</p>
      )}
      <div className="mt-6 h-px w-full bg-linear-to-r from-accent/60 via-line to-transparent" aria-hidden="true"></div>
    </header>
  );
};
