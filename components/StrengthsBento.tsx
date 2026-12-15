import React from 'react';

/**
 * "What I bring" as a bento grid.
 * The UI/UX strength (the one that is fully mine) gets the large tile with the design-to-build flow;
 * the others are smaller tiles. Text comes from KEY_STRENGTHS in constants.ts.
 */

const icons: Record<string, React.ReactNode> = {
  design: <path d="M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z" />,
  apps: <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></>,
  chart: <path d="M4 20V10M10 20V4M16 20v-8M22 20H2" />,
  flow: <path d="M9 11l3 3 8-8M20 12v7a2 2 0 01-2 2H6a2 2 0 01-2-2V5a2 2 0 012-2h9" />,
  lock: <><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 018 0v4" /></>,
  phone: <><rect x="7" y="2" width="10" height="20" rx="2.5" /><path d="M11 18h2" /></>,
};

const pickIcon = (text: string) => {
  const t = text.toLowerCase();
  if (t.includes('ui/ux')) return 'design';
  if (t.includes('otp') || t.includes('verification')) return 'lock';
  if (t.includes('mobile') || t.includes('pwa')) return 'phone';
  if (t.includes('ticket') || t.includes('workflow')) return 'flow';
  if (t.includes('report') || t.includes('dashboard') && !t.includes('apps')) return 'chart';
  return 'apps';
};

const Icon: React.FC<{ name: string }> = ({ name }) => (
  <span className="w-10 h-10 rounded-xl grid place-items-center bg-accent/12 text-accent-soft" aria-hidden="true">
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{icons[name]}</svg>
  </span>
);

export const StrengthsBento: React.FC<{ strengths: string[] }> = ({ strengths }) => {
  const leadIndex = Math.max(0, strengths.findIndex(s => /ui\/ux/i.test(s)));
  const lead = strengths[leadIndex];
  const rest = strengths.filter((_, i) => i !== leadIndex);
  const tile = 'glass rounded-3xl p-6 md:p-7 transition-[translate,border-color] duration-300 hover:-translate-y-0.5 hover:border-accent/35';

  return (
    <ul className="grid grid-cols-1 md:grid-cols-6 gap-4">
      <li className={`${tile} md:col-span-3 md:row-span-2 flex flex-col bg-[radial-gradient(120%_100%_at_100%_0%,rgba(37,99,235,0.22),transparent_55%)]!`}>
        <Icon name="design" />
        <h3 className="mt-5 text-2xl md:text-3xl font-semibold tracking-tight leading-tight max-w-[16ch]">{lead}</h3>
        <p className="mt-3 text-muted leading-relaxed max-w-[44ch]">
          I start with a pencil sketch, build the structure in HTML, then style and refine it with the team through review rounds. The B2B app revamp and Mirabella I designed in Figma first.
        </p>
        <ol className="mt-auto pt-8 flex flex-wrap items-center gap-2 mono text-sm" aria-label="How a screen goes from idea to production">
          {['Sketch', 'HTML', 'Style', 'Review', 'Live'].map((step, i) => (
            <li key={step} className="flex items-center gap-2">
              {i > 0 && <span className="text-accent-soft" aria-hidden="true">→</span>}
              <span className="rounded-lg border border-line bg-black/40 px-2.5 py-1">{step}</span>
            </li>
          ))}
        </ol>
      </li>
      {rest.map((s, i) => (
        <li key={s} className={`${tile} ${i < 2 ? 'md:col-span-3' : 'md:col-span-2'}`}>
          <Icon name={pickIcon(s)} />
          <h3 className="mt-4 text-lg font-semibold leading-snug tracking-tight">{s}</h3>
        </li>
      ))}
    </ul>
  );
};
