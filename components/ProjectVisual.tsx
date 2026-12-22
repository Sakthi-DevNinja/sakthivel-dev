import React from 'react';
import { Phone, Browser } from './ui/DeviceFrames';

/**
 * The picture beside each project.
 * Every project is shown as my own coded recreation of its flow, not real screenshots.
 */

const Tag: React.FC<{ tone?: 'blue' | 'amber' | 'green'; children: React.ReactNode }> = ({ tone = 'blue', children }) => {
  const tones = { blue: 'bg-blue-500/15 text-blue-300', amber: 'bg-amber-400/15 text-amber-300', green: 'bg-emerald-400/15 text-emerald-300' };
  return <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-semibold whitespace-nowrap ${tones[tone]}`}>{children}</span>;
};

const Ticket: React.FC<{ title: string; tag: string; tone?: 'blue' | 'amber' | 'green'; lift?: boolean }> = ({ title, tag, tone, lift }) => (
  <div className={`rounded-lg border p-2 mb-2 bg-neutral-900 ${lift ? 'border-blue-400 -rotate-2 shadow-lg shadow-black/50' : 'border-neutral-800'}`}>
    <p className="leading-snug mb-1.5 text-neutral-200">{title}</p>
    <Tag tone={tone}>{tag}</Tag>
  </div>
);

const Kanban = () => (
  <Browser>
    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 p-3">
      {[
        ['Open', [['Login OTP not received', 'High', 'amber'], ['Add export to report', 'Feature', 'blue']]],
        ['In progress', [['Invoice PDF tax total', 'High', 'amber', true], ['Slow customer search', 'Issue', 'blue']]],
        ['Review', [['New dashboard filter', 'Feature', 'blue']]],
        ['Closed', [['Demo for new client', 'Done', 'green'], ['Email template fix', 'Done', 'green']]],
      ].map(([col, items], i) => (
        <div key={col as string} className={i === 3 ? 'hidden sm:block' : ''}>
          <p className="text-neutral-400 font-semibold mb-2">{col as string}</p>
          {(items as [string, string, 'blue' | 'amber' | 'green', boolean?][]).map(([t, g, tone, lift]) => (
            <Ticket key={t} title={t} tag={g} tone={tone} lift={lift} />
          ))}
        </div>
      ))}
    </div>
  </Browser>
);

const Timer = () => (
  <Browser>
    <div className="p-4 space-y-3">
      <div className="flex items-center justify-between rounded-lg border border-blue-500/40 bg-blue-500/10 p-3">
        <div><p className="text-neutral-400">Running on</p><p className="text-sm text-white font-semibold">Invoice PDF tax total</p></div>
        <p className="mono text-lg text-white tabular-nums">01:42:18</p>
      </div>
      {[['Customer support', 72], ['Feature work', 54], ['Reviews', 28]].map(([label, w]) => (
        <div key={label as string}>
          <div className="flex justify-between text-neutral-400 mb-1"><span>{label}</span><span className="mono">{Math.round((w as number) / 10)}h</span></div>
          <div className="h-2 rounded-full bg-neutral-800 overflow-hidden"><div className="h-full bg-blue-500" style={{ width: `${w}%` }} /></div>
        </div>
      ))}
    </div>
  </Browser>
);

const Chat = () => (
  <Phone>
    <div className="px-5 pt-2 pb-3 border-b border-neutral-800 flex items-center gap-3">
      <span className="w-9 h-9 rounded-full bg-blue-500/20 text-blue-300 grid place-items-center font-semibold">SR</span>
      <div><p className="text-sm text-white font-semibold">Invoice PDF tax total</p><p className="text-xs text-emerald-400">Support · online</p></div>
    </div>
    <div className="flex-1 p-4 space-y-3">
      <p className="text-center text-xs text-neutral-500">Today</p>
      <p className="max-w-[82%] rounded-2xl rounded-bl-sm bg-neutral-800 px-3.5 py-2.5 text-neutral-200">Can you check the tax rounding on this one?</p>
      <p className="max-w-[82%] ml-auto rounded-2xl rounded-br-sm bg-blue-600 px-3.5 py-2.5 text-white">On it. The fix is ready for review.</p>
      <p className="max-w-[82%] ml-auto rounded-2xl rounded-br-sm bg-blue-600 px-3.5 py-2.5 text-white">Edited: rounding now matches the invoice.</p>
      <p className="max-w-[82%] rounded-2xl rounded-bl-sm bg-neutral-800 px-3.5 py-2.5 text-neutral-200">Thanks, looks right now.</p>
      <p className="text-center text-xs text-neutral-500 pt-1">Ticket closed · chat locked</p>
    </div>
    <div className="mx-4 mb-3 rounded-full border border-neutral-800 bg-neutral-900 px-4 py-2.5 text-neutral-500">Chat is locked</div>
  </Phone>
);

const FieldJobs = () => (
  <Phone>
    <div className="px-5 pt-2 pb-3"><p className="text-neutral-400">Tuesday · 3 jobs</p><p className="text-xl text-white font-semibold">My jobs</p></div>
    <div className="flex gap-1.5 px-4 pb-2">
      {['Open', 'In progress', 'Closed'].map((t, i) => (
        <span key={t} className={`flex-1 text-center rounded-lg py-2 font-semibold whitespace-nowrap ${i === 0 ? 'bg-blue-600 text-white' : 'bg-neutral-900 text-neutral-400'}`}>{t}</span>
      ))}
    </div>
    <div className="mx-4 my-2 rounded-2xl border border-neutral-800 bg-neutral-900 p-3.5"><div className="flex justify-between"><p className="text-white font-semibold">AC unit not cooling</p><span className="text-xs text-amber-300">High</span></div><p className="text-neutral-400 mt-0.5">10:30 AM · 4.2 km away</p><p className="text-emerald-400 mt-2 text-xs font-semibold">✓ GPS check-in ready</p></div>
    <div className="mx-4 my-2 rounded-2xl border border-neutral-800 bg-neutral-900 p-3.5"><p className="text-white font-semibold">Quarterly maintenance</p><p className="text-neutral-400 mt-0.5">Checklist 6 of 9</p><div className="h-1.5 mt-2.5 rounded-full bg-neutral-800"><div className="h-full w-2/3 rounded-full bg-blue-500" /></div></div>
    <div className="mx-4 my-2 rounded-2xl border border-neutral-800 bg-neutral-900 p-3.5"><p className="text-white font-semibold">New installation</p><p className="text-neutral-400 mt-0.5">2:00 PM · visit report + photos</p></div>
    <p className="mx-4 mt-auto mb-3 rounded-2xl bg-white text-black text-center font-semibold py-3">Close job with OTP</p>
  </Phone>
);

const Verify = () => (
  <Phone>
    <div className="px-5 pt-2">
      <div className="flex gap-1.5 mb-4" aria-hidden="true">{[1, 1, 1, 0].map((on, i) => <span key={i} className={`h-1 flex-1 rounded-full ${on ? 'bg-blue-500' : 'bg-neutral-800'}`} />)}</div>
      <p className="text-neutral-400">Step 3 of 4</p><p className="text-xl text-white font-semibold">Verify your mobile</p><p className="text-neutral-400 mt-1">Enter the code we sent to +91 ••••• •4210</p>
    </div>
    <div className="flex gap-2.5 justify-center my-6">
      {['4', '8', '1', ''].map((d, i) => (
        <span key={i} className={`w-12 h-14 rounded-xl grid place-items-center text-xl text-white border ${d ? 'border-neutral-700 bg-neutral-900' : 'border-blue-500 bg-blue-500/10'}`}>{d}</span>
      ))}
    </div>
    <p className="text-center text-neutral-400">Resend code in <span className="text-white">0:24</span></p>
    <div className="mx-5 mt-6 space-y-3 text-neutral-300">
      <p className="flex justify-between"><span>Details reviewed</span><span className="text-emerald-400">✓</span></p>
      <p className="flex justify-between"><span>Documents uploaded</span><span className="text-emerald-400">✓</span></p>
      <p className="flex justify-between"><span>Email verified</span><span className="text-neutral-500">Next</span></p>
    </div>
    <p className="mx-4 mt-auto mb-3 rounded-2xl bg-blue-600 text-white text-center font-semibold py-3">Verify</p>
  </Phone>
);

const Order = () => (
  <Phone>
    <div className="px-5 pt-2 pb-3 flex justify-between items-end"><div><p className="text-neutral-400">Catalogue</p><p className="text-xl text-white font-semibold">New order</p></div><span className="rounded-full bg-blue-600 text-white px-2.5 py-1 font-semibold">Cart 3</span></div>
    <p className="mx-4 mb-2 rounded-xl border border-neutral-800 bg-neutral-900 px-3 py-2.5 text-neutral-500">Search products</p>
    {[['Industrial bearing 6205', '₹ 420', 2], ['Seal kit, 40 mm', '₹ 185', 1], ['Grease cartridge', '₹ 260', 0], ['V-belt A-42', '₹ 310', 0]].map(([n, p, q]) => (
      <div key={n as string} className="mx-4 my-1.5 flex items-center justify-between rounded-2xl border border-neutral-800 bg-neutral-900 p-3">
        <div><p className="text-white font-semibold">{n}</p><p className="text-neutral-400">{p}</p></div>
        <span className={`w-8 h-8 rounded-lg grid place-items-center font-semibold ${q ? 'bg-blue-600 text-white' : 'border border-neutral-700 text-neutral-400'}`}>{q || '+'}</span>
      </div>
    ))}
    <div className="mx-4 mt-auto mb-3 rounded-2xl bg-white text-black font-semibold py-3 px-4 flex justify-between"><span>Place order</span><span>₹ 1,025</span></div>
  </Phone>
);

const Dashboard: React.FC<{ title: string; stats: [string, string][]; bars: number[] }> = ({ title, stats, bars }) => (
  <Browser>
    <div className="p-4">
      <p className="text-sm text-white font-semibold mb-3">{title}</p>
      <div className="grid grid-cols-3 gap-2 mb-4">
        {stats.map(([k, v]) => (
          <div key={k} className="rounded-lg border border-neutral-800 bg-neutral-900 p-2.5"><p className="text-neutral-400">{k}</p><p className="text-base text-white font-semibold">{v}</p></div>
        ))}
      </div>
      <div className="flex items-end gap-2 h-24 border-b border-neutral-800" aria-hidden="true">
        {bars.map((h, i) => (
          <div key={i} className={`flex-1 rounded-t ${i === bars.length - 2 ? 'bg-blue-500' : 'bg-blue-500/30'}`} style={{ height: `${h}%` }} />
        ))}
      </div>
    </div>
  </Browser>
);

/* Restaurant website + its menu admin (my recreation, not the live screens) */
const Restaurant = () => (
  <div className="relative w-full max-w-lg pb-10 sm:pb-0">
    <Browser>
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-neutral-800">
        <span className="font-bold text-white tracking-wide">Ristorante</span>
        <span className="hidden sm:flex gap-3 text-neutral-400"><span className="text-white">Home</span><span>Menu</span><span>Specials</span><span>Coupons</span></span>
        <span className="rounded-md bg-red-600 text-white px-2 py-1 font-semibold">Order now</span>
      </div>
      <div className="p-4 bg-[radial-gradient(80%_100%_at_100%_0%,rgba(220,38,38,0.18),transparent_60%)]">
        <p className="text-base text-white font-semibold">Italian restaurant &amp; pizza</p>
        <p className="text-neutral-400 mt-1 max-w-[30ch]">Fresh menu, daily specials and coupons, updated live from the admin.</p>
        <div className="grid grid-cols-3 gap-2 mt-4">
          {[['Main menu', 'from-amber-500/40'], ['Catering', 'from-red-500/40'], ['Daily specials', 'from-emerald-500/30']].map(([t, c]) => (
            <div key={t} className={`rounded-lg border border-neutral-800 bg-linear-to-br ${c} to-neutral-900 p-2.5 h-20 flex items-end`}>
              <span className="text-white font-semibold">{t}</span>
            </div>
          ))}
        </div>
      </div>
    </Browser>
    <div className="absolute -right-2 sm:-right-6 -bottom-2 sm:-bottom-8 keep-dark w-52 rounded-xl bg-[#0b0b0b] border border-blue-500/40 shadow-2xl shadow-black/60 p-3 text-xs">
      <p className="text-neutral-400 mb-2">Menu admin · Daily specials</p>
      {[['Margherita pizza', '$12.99'], ['Baked ziti', '$14.50'], ['Tiramisu', '$6.99']].map(([n, pr], i) => (
        <div key={n} className={`flex items-center gap-2 rounded-md px-2 py-1.5 mb-1 ${i === 1 ? 'bg-blue-500/15 border border-blue-500/40' : 'bg-neutral-900'}`}>
          <span className="text-neutral-500" aria-hidden="true">⋮⋮</span>
          <span className="flex-1 text-neutral-200">{n}</span>
          <span className="text-neutral-400">{pr}</span>
        </div>
      ))}
      <p className="text-emerald-400 mt-1.5">● Live on the website</p>
    </div>
  </div>
);

/* Community PWA: home tiles + a song screen (my recreation) */
const Community = () => (
  <div className="flex items-center">
    <Phone className="relative z-10">
      <div className="mx-3 h-28 rounded-2xl bg-linear-to-br from-blue-600/60 via-sky-500/30 to-neutral-900 p-3 flex items-end">
        <div><p className="text-xs text-neutral-200">Upcoming event</p><p className="text-white font-semibold">Sunday gathering</p></div>
      </div>
      <div className="grid grid-cols-3 gap-2 p-3">
        {[['Founder', 'from-amber-500/50'], ['Prayer', 'from-sky-500/50'], ['Songs', 'from-blue-500/50'], ['Events', 'from-emerald-500/40'], ['Store', 'from-rose-500/40'], ['Donate', 'from-teal-500/40']].map(([t, c]) => (
          <div key={t} className={`aspect-square rounded-xl bg-linear-to-br ${c} to-neutral-900 p-2 flex items-end`}>
            <span className="text-white font-semibold">{t}</span>
          </div>
        ))}
      </div>
      <div className="mt-auto flex justify-around border-t border-neutral-800 py-3 text-neutral-500" aria-hidden="true">
        <span className="text-blue-400">●</span><span>○</span><span>○</span><span>○</span>
      </div>
    </Phone>
    <div className="hidden sm:block -ml-28 translate-y-8 opacity-80">
      <Phone>
        <div className="px-5 pt-2"><p className="text-neutral-400">Songs</p><p className="text-lg text-white font-semibold">A song of hope</p></div>
        <div className="flex gap-1.5 px-5 mt-3">
          <span className="rounded-full bg-blue-600 text-white px-3 py-1 font-semibold">Tamil</span>
          <span className="rounded-full bg-neutral-900 text-neutral-400 px-3 py-1 font-semibold">English</span>
        </div>
        <div className="px-5 py-4 space-y-2.5" aria-hidden="true">
          {[90, 75, 82, 60, 88, 70, 80, 55].map((w, i) => <div key={i} className="h-2 rounded-full bg-neutral-800" style={{ width: `${w}%` }} />)}
        </div>
        <div className="mx-4 mt-auto mb-3 rounded-2xl bg-neutral-900 border border-neutral-800 p-3">
          <div className="h-1.5 rounded-full bg-neutral-800"><div className="h-full w-2/5 rounded-full bg-blue-500" /></div>
          <div className="flex justify-between text-neutral-400 mt-2"><span>01:48</span><span className="text-white">▶</span><span>04:20</span></div>
        </div>
      </Phone>
    </div>
  </div>
);

/** What each picture shows, for screen readers and search */
const SHOWS: Record<string, string> = {
  'restaurant-website': 'restaurant home page with its menu admin',
  'mirabella-ministry': 'phone app home screen and a song screen',
  'ticket-management': 'ticket board with open, in progress, review and closed columns',
  'time-tracking': 'running timer and hours by type of work',
  'in-ticket-chat': 'phone chat inside a support ticket',
  'field-service-app': "phone list of a technician's jobs for the day",
  'customer-verification': 'phone screen for entering a verification code',
  'b2b-order-app': 'phone product catalogue with a new order',
  'service-agreement-dashboard': 'dashboard of service agreements and planned visits',
  'lead-follow-up-dashboard': 'dashboard of leads, calls and follow-ups',
  'management-dashboards': 'business overview dashboard with key numbers and a chart',
};

export const visualAlt = (id: string, name: string) =>
  SHOWS[id] ? `${name}: ${SHOWS[id]} (recreated design)` : name;

export const ProjectVisual: React.FC<{ id: string; name: string }> = ({ id, name }) => {
  switch (id) {
    case 'restaurant-website':
      return <Restaurant />;
    case 'mirabella-ministry':
      return <Community />;
    case 'ticket-management':
      return <Kanban />;
    case 'time-tracking':
      return <Timer />;
    case 'in-ticket-chat':
      return <Chat />;
    case 'field-service-app':
      return <FieldJobs />;
    case 'customer-verification':
      return <Verify />;
    case 'b2b-order-app':
      return <Order />;
    case 'service-agreement-dashboard':
      return <Dashboard title="Service agreements" stats={[['Active', '48'], ['Visits due', '12'], ['Planned', '9']]} bars={[40, 55, 35, 70, 60, 85, 50]} />;
    case 'lead-follow-up-dashboard':
      return <Dashboard title="Lead follow-ups" stats={[['New', '26'], ['Calls today', '14'], ['Follow-ups', '8']]} bars={[30, 45, 60, 40, 75, 65, 55]} />;
    case 'management-dashboards':
      return <Dashboard title="Business overview" stats={[['Receivables', '₹ 4.2L'], ['Pipeline', '31'], ['Projects', '12']]} bars={[50, 62, 45, 70, 58, 90, 66]} />;
    default:
      return <p className="text-neutral-500 text-sm">{name}</p>;
  }
};
