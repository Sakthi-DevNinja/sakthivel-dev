import React from 'react';

/** A floating glass card with an icon, a bold line and a muted line. */
export const InfoChip: React.FC<{
  icon: React.ReactNode;
  title: string;
  sub: string;
  className?: string;
} & React.HTMLAttributes<HTMLDivElement>> = ({ icon, title, sub, className = '', ...rest }) => (
  <div className={`glass rounded-2xl px-3.5 py-3 bg-black/60! flex items-center gap-3 ${className}`} {...rest}>
    <span className="w-8 h-8 rounded-lg grid place-items-center bg-accent/15 text-accent-soft">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">{icon}</svg>
    </span>
    <span>
      <b className="block text-sm">{title}</b>
      <span className="text-xs text-muted">{sub}</span>
    </span>
  </div>
);
