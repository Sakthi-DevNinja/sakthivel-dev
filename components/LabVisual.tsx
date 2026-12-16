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

export const LabVisual: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case 'district-38':
      return <StoreMockup />;
    default:
      return null;
  }
};
