import React from 'react';

/** A small glass pill with a glowing dot, e.g. "Open to new roles". */
export const StatusPill: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <p className={`glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm text-neutral-200 ${className}`}>
    <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_0_4px_rgba(52,211,153,0.15)]" aria-hidden="true"></span>
    {children}
  </p>
);
