import React from 'react';

/** Coded device frames for showing screens: a phone with notch, status bar and home bar, and a browser window. */

export const Phone: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <div className={`keep-dark w-64 sm:w-72 aspect-[9/19] rounded-[2.8rem] p-2.5 bg-neutral-900 border border-neutral-700/70 shadow-[0_40px_80px_-30px_rgba(37,99,235,0.55)] ${className}`}>
    <div className="relative h-full rounded-[2.2rem] bg-[#0b0b0b] border border-neutral-800 overflow-hidden text-[0.8125rem] flex flex-col">
      <div className="flex items-center justify-between px-6 pt-3 pb-2 text-xs text-neutral-300" aria-hidden="true">
        <span className="font-semibold">9:41</span>
        <span className="absolute left-1/2 top-2.5 -translate-x-1/2 w-24 h-6 rounded-full bg-black border border-neutral-800" />
        <span className="flex items-center gap-1">
          <svg width="16" height="10" viewBox="0 0 16 10" fill="currentColor"><rect x="0" y="6" width="3" height="4" rx="1" /><rect x="4.5" y="4" width="3" height="6" rx="1" /><rect x="9" y="2" width="3" height="8" rx="1" /><rect x="13" y="0" width="3" height="10" rx="1" /></svg>
          <svg width="22" height="11" viewBox="0 0 22 11" fill="none"><rect x="0.5" y="0.5" width="18" height="10" rx="3" stroke="currentColor" /><rect x="2" y="2" width="13" height="7" rx="1.5" fill="currentColor" /><rect x="19.5" y="3.5" width="2" height="4" rx="1" fill="currentColor" /></svg>
        </span>
      </div>
      <div className="flex-1 flex flex-col min-h-0">{children}</div>
      <div className="h-1 w-28 rounded-full bg-neutral-600 mx-auto mb-2 mt-1 shrink-0" aria-hidden="true" />
    </div>
  </div>
);

export const Browser: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="keep-dark w-full max-w-lg rounded-xl bg-[#0b0b0b] border border-neutral-800 overflow-hidden shadow-[0_40px_80px_-30px_rgba(37,99,235,0.55)] text-xs">
    <div className="flex gap-1.5 px-3 py-2.5 border-b border-neutral-800" aria-hidden="true">
      <i className="w-2.5 h-2.5 rounded-full bg-neutral-700" /><i className="w-2.5 h-2.5 rounded-full bg-neutral-700" /><i className="w-2.5 h-2.5 rounded-full bg-neutral-700" />
    </div>
    {children}
  </div>
);
