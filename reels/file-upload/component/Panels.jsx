// The three panels around the upload: file types, speed and storage
import { useEffect, useRef } from 'react';
import { drawSpeed } from './animations.js';
import { Icon } from './Picture.jsx';
import { kinds, showSize, words } from './settings.js';

const sum = (files, kind) => files.reduce((all, file) => all + (kind === 'all' || file.kind === kind ? file.bytes : 0), 0);

/* ---------- Show only photos, videos or documents ---------- */

export function Kinds({ files, kind, onKind }) {
  return (
    <div className="upl-kinds" role="group" aria-label={words.kinds}>
      {['all', ...Object.keys(kinds)].map((name) => (
        <button type="button" key={name} aria-pressed={kind === name} onClick={() => onKind(name)}>
          <Icon name={name} />
          <span>{words.kind[name]}</span>
          <b>{files.filter((file) => name === 'all' || file.kind === name).length}</b>
        </button>
      ))}
    </div>
  );
}

/* ---------- The last seven days. While files upload: the live speed ---------- */

export function Speed({ files, saved, state }) {
  const card = useRef(null);
  const now = useRef(null);
  now.current = { state, sent: files.reduce((all, file) => all + file.sent, 0), size: files.reduce((all, file) => all + (file.step === 'refused' ? file.sent : file.size), 0) };
  const live = state !== 'empty';
  useEffect(() => (live ? drawSpeed(card.current, () => now.current) : undefined), [live]);

  const days = Array.from({ length: 7 }, (_, back) => {
    const day = new Date();
    day.setDate(day.getDate() - 6 + back);
    const bytes = saved.filter((file) => new Date(file.date).toDateString() === day.toDateString()).reduce((all, file) => all + file.size, 0);
    return { name: day.toLocaleDateString('en', { weekday: 'short' }), bytes };
  });
  const most = Math.max(1, ...days.map((day) => day.bytes));

  return (
    <div className="upl-panel upl-speed" ref={card} data-live={live}>
      <p className="upl-label">{live ? words.speed : words.week}</p>
      <p className="upl-big" data-now>{live ? words.perSecond('0') : showSize(days.reduce((all, day) => all + day.bytes, 0))}</p>
      <div className="upl-chart" aria-hidden="true">
        {live ? <canvas /> : days.map((day, index) => (
          <span className="upl-day" key={day.name} data-most={day.bytes === most} style={{ '--high': day.bytes / most, '--n': index }}><i /><small>{day.name.slice(0, 1)}</small></span>
        ))}
      </div>
      {live && <p className="upl-left" data-left />}
    </div>
  );
}

/* ---------- How full the storage is ---------- */

export function Storage({ files, total }) {
  const used = sum(files, 'all');
  let start = 0;
  return (
    <div className="upl-panel upl-storage">
      <div className="upl-ring">
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="50" r="41" />
          {Object.entries(kinds).map(([name, { colour }]) => {
            const part = Math.min(100 - start, (sum(files, name) / total) * 100);
            const at = start;
            start += part;
            return <circle key={name} cx="50" cy="50" r="41" pathLength="100" style={{ stroke: colour, strokeDasharray: `${Math.max(0, part - 1.2)} 100`, strokeDashoffset: -at }} />;
          })}
        </svg>
        <p><strong>{Math.min(100, Math.round((used / total) * 100))}%</strong><small>{words.full}</small></p>
      </div>
      <p className="upl-free"><strong>{showSize(Math.max(0, total - used))}</strong> {words.free(showSize(total))}</p>
      <ul>
        {Object.entries(kinds).map(([name, { colour }]) => <li key={name}><i style={{ background: colour }} />{words.kind[name]}<b>{showSize(sum(files, name))}</b></li>)}
      </ul>
    </div>
  );
}
