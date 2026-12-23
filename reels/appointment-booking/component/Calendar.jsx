import { show, words } from './settings.js';

/** The desk calendar: one page for every day, and the rubber stamp. */
export default function Calendar({ days, date, time }) {
  return (
    <div className="bok-calendar">
      <span className="bok-floor" />
      <span className="bok-back" />
      <div className="bok-board">
        <div className="bok-pages">
          {days.map((day, index) => (
            <div className="bok-page" key={day.date} style={{ zIndex: days.length - index }}>
              <div className="bok-page-front">
                <div className="bok-page-date">
                  <span>{show.month(day.date)}</span>
                  <strong>{show.day(day.date)}</strong>
                  <span>{show.weekday(day.date)}</span>
                </div>
                <div className="bok-page-lines">
                  {day.date === date && time && <b key={time}>{show.time(date, time)}</b>}
                  <span className="bok-mark">
                    <svg viewBox="0 0 16 16"><path d="m3 8.500 3.300 3.300L13 4.700" /></svg>
                    {words.stamp}
                  </span>
                </div>
              </div>
              <div className="bok-page-back" />
            </div>
          ))}
        </div>
      </div>
      <span className="bok-rings">{Array.from({ length: 7 }, (_, ring) => <i key={ring} />)}</span>
      <Stamp />
    </div>
  );
}

function Stamp() {
  return (
    <svg className="bok-stamp" viewBox="0 0 96 104">
      <defs>
        <linearGradient id="bok-knob" x1="0" x2="1" y2="0.4">
          <stop stopColor="#c9a4ff" />
          <stop offset="0.45" stopColor="#7d3ff0" />
          <stop offset="1" stopColor="#40158f" />
        </linearGradient>
        <linearGradient id="bok-metal" x2="1">
          <stop stopColor="#8d90a6" />
          <stop offset="0.3" stopColor="#fdfdff" />
          <stop offset="0.65" stopColor="#b9bccd" />
          <stop offset="1" stopColor="#74778d" />
        </linearGradient>
        <linearGradient id="bok-block" x2="0" y2="1">
          <stop stopColor="#8f55fa" />
          <stop offset="1" stopColor="#4a1ba6" />
        </linearGradient>
      </defs>
      <rect x="10" y="92" width="76" height="9" rx="3" fill="#1c0b3d" />
      <rect x="5" y="69" width="86" height="25" rx="9" fill="url(#bok-block)" />
      <path d="M14 72.500h68" stroke="#d9c2ff" strokeWidth="2.500" strokeLinecap="round" opacity="0.8" />
      <rect x="37" y="54" width="22" height="16" rx="3" fill="url(#bok-metal)" />
      <path d="M48 3c15 0 24 10 24 22 0 11-8 15-10 23-1 5-3 8-6 8H40c-3 0-5-3-6-8-2-8-10-12-10-23C24 13 33 3 48 3Z" fill="url(#bok-knob)" />
      <path d="M32 22c1-7 6-12 13-13" fill="none" stroke="#fff" strokeWidth="4.500" strokeLinecap="round" opacity="0.75" />
    </svg>
  );
}
