import React from 'react';
import { Browser } from './ui/DeviceFrames';

/**
 * Coded preview for each Product Lab project (no screenshots, same approach as the work section).
 */

const helmetTones = ['from-red-500/70', 'from-amber-400/70', 'from-sky-500/60', 'from-neutral-300/60'];

/* District 38: a motorcycle gear store, recreated as a small shop screen */
const StoreMockup = () => (
  <Browser>
    <div className="flex items-center justify-between px-4 py-2.5 bg-white text-neutral-900 border-b border-neutral-200">
      <span className="flex items-center gap-2">
        <span className="w-6 h-6 rounded-md bg-yellow-400 grid place-items-center text-[0.75rem] font-black text-neutral-900">38</span>
        <span className="font-extrabold tracking-tight">DISTRICT 38</span>
      </span>
      <span className="hidden sm:flex gap-3 text-neutral-600"><span className="text-neutral-900 font-semibold">Shop</span><span>Helmets</span><span>Riding gear</span><span>Brands</span></span>
      <span className="rounded-md bg-orange-600 text-white px-2 py-1 font-semibold">Cart 2</span>
    </div>
    <div className="bg-neutral-100 p-3">
      <div className="rounded-lg bg-neutral-900 text-white p-3 mb-3">
        <p className="text-orange-400 font-semibold">Riding gear</p>
        <p className="text-sm font-extrabold uppercase leading-tight">Helmets, jackets and gloves for every ride</p>
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
        {helmetTones.map((tone, i) => (
          <div key={tone} className={`rounded-lg bg-white border border-neutral-200 p-2 ${i === 3 ? 'hidden sm:block' : ''}`}>
            <div className={`aspect-square rounded-md bg-linear-to-br ${tone} to-neutral-900 mb-2 grid place-items-center`}>
              <span className="w-3/5 h-2/5 rounded-t-full bg-black/40 border-b-4 border-white/50" aria-hidden="true" />
            </div>
            <p className="text-neutral-900 font-semibold leading-tight">Full face helmet</p>
            <p className="text-emerald-600">In stock</p>
            <p className="text-neutral-900 font-bold">₹6,999</p>
          </div>
        ))}
      </div>
    </div>
  </Browser>
);

/* Unnamed project: an abstract locked panel that says nothing about what the product is */
const UnderWraps = () => (
  <div className="relative w-full max-w-lg aspect-[16/10] rounded-xl border border-neutral-800 bg-[#0b0b0b] overflow-hidden">
    <div className="absolute inset-0 blur-2xl opacity-70" aria-hidden="true">
      <span className="absolute -left-10 top-6 w-48 h-48 rounded-full bg-blue-600/50" />
      <span className="absolute right-0 bottom-0 w-56 h-40 rounded-full bg-sky-400/30" />
      <span className="absolute left-1/3 top-1/2 w-32 h-32 rounded-full bg-white/10" />
    </div>
    <div className="absolute inset-0 [background-image:linear-gradient(var(--color-line)_1px,transparent_1px),linear-gradient(90deg,var(--color-line)_1px,transparent_1px)] [background-size:28px_28px]" aria-hidden="true" />
    <div className="absolute inset-0 grid place-items-center">
      <div className="glass bg-black/70! rounded-2xl px-5 py-4 flex items-center gap-3 shadow-2xl">
        <span className="w-10 h-10 rounded-xl grid place-items-center bg-white/10 text-white">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 018 0v4" /></svg>
        </span>
        <span>
          <b className="block text-white">Under wraps</b>
          <span className="text-sm text-muted">Revealed at launch</span>
        </span>
      </div>
    </div>
  </div>
);

export const LabVisual: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case 'district-38':
      return <StoreMockup />;
    case 'unnamed':
      return <UnderWraps />;
    default:
      return null;
  }
};
