import React from 'react';

/** A native <details> list that stays folded until opened. Works with keyboard and screen readers, no script. */
export const FeaturesDisclosure: React.FC<{ features: string[]; className?: string }> = ({ features, className = '' }) => (
  <details className={`group/f ${className}`}>
    <summary className="cursor-pointer select-none text-sm text-accent-soft hover:text-ink transition-colors list-none inline-flex items-center gap-2 min-h-11">
      <svg className="transition-transform group-open/f:rotate-90" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
      Features ({features.length})
    </summary>
    <ul className="mt-2 space-y-2">
      {features.map((f) => (
        <li key={f} className="flex items-start gap-3 text-sm text-neutral-300 leading-relaxed">
          <span className="mt-2.5 h-px w-3 shrink-0 bg-accent" aria-hidden="true" />
          {f}
        </li>
      ))}
    </ul>
  </details>
);
