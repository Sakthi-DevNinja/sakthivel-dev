import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { BinBack, BinFront } from './Bin.jsx';
import FileTile from './FileTile.jsx';
import { sounds } from './sound.js';

const RING = 2 * Math.PI * 15;

// Where each file comes to rest in the bin, from the centre of the bin.
const PILE = [
  { x: -15, y: 19, turn: -12 }, { x: 16, y: 18, turn: 10 }, { x: 1, y: 2, turn: -5 },
  { x: -17, y: -9, turn: 9 }, { x: 18, y: -10, turn: -11 }, { x: 0, y: -16, turn: 6 },
];

const formatSize = (bytes) => {
  if (bytes >= 1e9) return `${(bytes / 1e9).toFixed(1)} GB`;
  const mb = bytes / 1e6;
  return mb >= 10 || mb === 0 ? `${Math.round(mb)} MB` : `${mb.toFixed(1)} MB`;
};
const countFiles = (n) => `${n} ${n === 1 ? 'file' : 'files'}`;
const sum = (files) => files.reduce((total, f) => total + f.size, 0);

/**
 * onDelete(ids) runs only when the undo time is over. Until then nothing has
 * been deleted, so Undo never needs the server.
 */
export default function DeleteWithUndo({ files, onDelete, onReset, undoSeconds = 5, title = 'Clean up downloads' }) {
  const [picked, setPicked] = useState([]);
  const [phase, setPhase] = useState('pick'); // pick | dropping | undo | returning | freed
  const [binned, setBinned] = useState([]);
  const [soundOn, setSoundOn] = useState(true);
  const card = useRef(null);
  const above = useRef(null); // files in the air
  const between = useRef(null); // files inside the bin
  const flyers = useRef([]);
  const motion = useRef(null);
  const clock = useRef(null);
  const undoButton = useRef(null);
  const live = useRef({});

  const $ = (selector) => card.current.querySelector(selector);
  const play = useCallback((name) => live.current.soundOn && sounds[name](), []);
  const pickedFiles = files.filter((f) => picked.includes(f.id));
  const binnedFiles = files.filter((f) => binned.includes(f.id));
  const left = files.filter((f) => !binned.includes(f.id));

  useLayoutEffect(() => { live.current = { soundOn, phase, binned, onDelete }; });
  // The lid turns on a hinge at its right end.
  useLayoutEffect(() => { gsap.set($('.bin-lid'), { svgOrigin: '125 46', smoothOrigin: false }); }, []);
  useEffect(() => () => {
    motion.current?.kill();
    clock.current?.kill();
  }, []);

  const run = useCallback((timeline) => {
    motion.current = timeline;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) timeline.progress(1);
  }, []);

  const lid = (open, options = {}) =>
    gsap.to($('.bin-lid'), {
      rotation: open * 58, y: open * -9,
      duration: 0.42, ease: 'back.out(1.8)', overwrite: true, ...options,
    });

  // The lid lifts a little as soon as something is selected.
  useEffect(() => {
    if (phase === 'pick') lid(picked.length ? 0.2 : 0);
  }, [phase, picked.length]);

  const toggle = (id) => {
    if (phase !== 'pick') return;
    play('pick');
    setPicked((ids) => (ids.includes(id) ? ids.filter((i) => i !== id) : [...ids, id]));
  };

  const bump = () => gsap.fromTo(card.current.querySelectorAll('.bin'),
    { scaleX: 1.07, scaleY: 0.93 },
    { scaleX: 1, scaleY: 1, transformOrigin: '50% 95%', duration: 0.5, ease: 'elastic.out(1.1, 0.4)', overwrite: true });

  const finish = useCallback(() => {
    const ids = live.current.binned;
    live.current.phase = 'freed';
    setPhase('freed');
    play('done');
    const tl = gsap.timeline({
      onComplete: () => {
        flyers.current.forEach(({ el }) => el.remove());
        flyers.current = [];
        gsap.set($('.bin-tick'), { strokeDashoffset: 1 });
        setBinned([]);
        setPhase('pick');
        live.current.onDelete?.(ids);
      },
    });
    tl.to(flyers.current.map((f) => f.el), { scale: 0.1, opacity: 0, y: '+=14', duration: 0.34, ease: 'power2.in', stagger: 0.03 })
      .to($('.bin-tick'), { strokeDashoffset: 0, duration: 0.36, ease: 'power2.out' }, 0.3)
      .add(bump, 0.36)
      .to($('.bin-tick'), { opacity: 0, duration: 0.25 }, 1.9)
      .set($('.bin-tick'), { opacity: 1, strokeDashoffset: 1 });
    run(tl);
  }, [play, run]);

  const startClock = () => {
    const time = { left: undoSeconds };
    clock.current = gsap.to(time, {
      left: 0, duration: undoSeconds, ease: 'none',
      onUpdate: () => {
        const ring = $('.ring-left');
        if (!ring) return;
        ring.style.strokeDashoffset = RING * (1 - time.left / undoSeconds);
        $('.seconds').textContent = Math.max(1, Math.ceil(time.left));
      },
      onComplete: finish,
    });
  };

  const remove = () => {
    if (live.current.phase !== 'pick' || !picked.length) return;
    live.current.phase = 'dropping'; // a second click must not start it again
    const box = card.current.getBoundingClientRect();
    const scale = box.width / card.current.offsetWidth; // the card may be scaled to fit
    const bin = $('.bin').getBoundingClientRect();
    const middle = { x: (bin.left + bin.width / 2 - box.left) / scale, y: (bin.top + bin.height * 0.62 - box.top) / scale };
    const mouth = (bin.top - box.top) / scale - 12;

    const tl = gsap.timeline({
      onComplete: () => {
        setPhase('undo');
        startClock();
      },
    });
    tl.add(lid(1), 0);

    flyers.current = pickedFiles.map((file, i) => {
      const row = $(`[data-row="${file.id}"]`);
      const tile = row.querySelector('.tile');
      const from = tile.getBoundingClientRect();
      const el = tile.cloneNode(true);
      el.classList.add('flyer');
      above.current.append(el);
      const start = { x: (from.left - box.left) / scale, y: (from.top - box.top) / scale };
      const spot = PILE[i % PILE.length];
      const end = { x: middle.x - 20 + spot.x, y: middle.y - 25 + spot.y - Math.floor(i / PILE.length) * 4 };
      const side = i % 2 ? 1 : -1;
      gsap.set(el, { ...start, rotation: 0, scale: 1 });
      gsap.set(tile, { opacity: 0 });

      const at = 0.12 + i * 0.13;
      tl.to(el, { x: middle.x - 20 + side * 14, duration: 0.46, ease: 'power1.inOut' }, at)
        .to(el, { y: mouth - 34, scale: 1.12, rotation: side * -16, duration: 0.46, ease: 'power3.out' }, at)
        .call(() => (motion.current === tl ? between : above).current.append(el), null, at + 0.46)
        .to(el, { x: end.x, y: end.y, scale: 0.8, rotation: spot.turn, duration: 0.3, ease: 'power2.in' }, at + 0.46)
        .call(() => { play('drop'); bump(); }, null, at + 0.75)
        .to(row, { height: 0, opacity: 0, marginBottom: 0, duration: 0.4, ease: 'power3.inOut' }, at + 0.14);
      return { el, start, row, tile };
    });

    tl.add(lid(0, { duration: 0.3, ease: 'power3.in', overwrite: false }), '>-0.02')
      .call(() => { play('lid'); bump(); });

    setBinned(picked);
    setPicked([]);
    setPhase('dropping');
    run(tl);
  };

  const undo = useCallback(() => {
    if (live.current.phase !== 'undo') return;
    live.current.phase = 'returning';
    clock.current?.kill();
    setPhase('returning');
    play('undo');
    const flying = [...flyers.current].reverse();
    const mouth = card.current.querySelector('.well').offsetTop - 6;
    const tl = gsap.timeline({
      onComplete: () => {
        flying.forEach(({ el, row, tile }) => {
          el.remove();
          gsap.set([row, tile], { clearProps: 'all' });
        });
        flyers.current = [];
        setBinned([]);
        setPhase('pick');
      },
    });
    tl.add(lid(1, { duration: 0.3 }), 0);
    flying.forEach(({ el, start, row }, i) => {
      const at = 0.14 + i * 0.1;
      tl.to(el, { y: mouth, scale: 1.1, rotation: i % 2 ? 14 : -14, duration: 0.28, ease: 'power2.out' }, at)
        .call(() => above.current.append(el), null, at + 0.28)
        .to(row, { height: 58, marginBottom: 8, opacity: 1, duration: 0.42, ease: 'power3.out' }, at + 0.1)
        .to(el, { x: start.x, duration: 0.44, ease: 'power1.inOut' }, at + 0.28)
        .to(el, { y: start.y, scale: 1, rotation: 0, duration: 0.44, ease: 'back.out(1.1)' }, at + 0.28);
    });
    tl.add(lid(0, { duration: 0.32, ease: 'power3.in', overwrite: false }), 0.4 + flying.length * 0.1);
    run(tl);
  }, [play, run]);

  // Ctrl+Z (or Cmd+Z) works too, as people expect.
  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && !e.shiftKey && e.key.toLowerCase() === 'z' && live.current.phase === 'undo') {
        e.preventDefault();
        undo();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [undo]);

  // Whoever pressed Delete with the keyboard lands on Undo.
  useEffect(() => {
    if (phase === 'undo' && (document.activeElement === document.body || card.current.contains(document.activeElement))) {
      undoButton.current?.focus({ preventScroll: true });
    }
  }, [phase]);

  const allPicked = left.length > 0 && picked.length === left.length;
  const inBin = phase === 'dropping' || phase === 'undo' || phase === 'returning';
  const empty = files.length === 0;

  return (
    <section className="card" ref={card} data-phase={phase} aria-label={title}>
      <header>
        <div>
          <h2>{title}</h2>
          <p>{empty ? 'Nothing left to delete' : `${countFiles(left.length)}, ${formatSize(sum(left))}`}</p>
        </div>
        <button type="button" className="round" aria-label="Sound" aria-pressed={soundOn} onClick={() => setSoundOn((on) => !on)}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z" />
            {soundOn ? <path d="M15.500 9a4.500 4.500 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11" /> : <path d="m16 9.500 5 5m0-5-5 5" />}
          </svg>
        </button>
      </header>

      <div className="well" />

      <div className="list">
        <div className="list-head" hidden={empty}>
          <span>{picked.length ? `${picked.length} selected` : 'Choose what to delete'}</span>
          <button
            type="button"
            className="link"
            disabled={phase !== 'pick' || !left.length}
            onClick={() => { play('pick'); setPicked(allPicked ? [] : left.map((f) => f.id)); }}
          >
            {allPicked ? 'Clear' : 'Select all'}
          </button>
        </div>
        {files.map((file) => (
          <label className="row" key={file.id} data-row={file.id} data-picked={picked.includes(file.id)} inert={binned.includes(file.id)}>
            <span className="row-in">
              <FileTile kind={file.kind} />
              <span className="name">
                <strong>{file.name}</strong>
                <small>{formatSize(file.size)}</small>
              </span>
              <input type="checkbox" checked={picked.includes(file.id)} onChange={() => toggle(file.id)} />
              <span className="check" aria-hidden="true">
                <svg viewBox="0 0 16 16"><path d="m3.800 8.400 2.800 2.800 5.600-6" /></svg>
              </span>
            </span>
          </label>
        ))}
        {empty && phase === 'pick' && (
          <div className="empty">
            <strong>All clean</strong>
            <span>New downloads will show up here.</span>
            {onReset && <button type="button" className="link" onClick={onReset}>Bring back the sample files</button>}
          </div>
        )}
      </div>

      <footer>
        {phase === 'freed' ? (
          <div className="bar freed">{formatSize(sum(binnedFiles))} freed</div>
        ) : inBin ? (
          <div className="bar undo" data-ready={phase === 'undo'}>
            <span>
              <strong>{countFiles(binned.length)} in bin</strong>
              <small>{phase === 'returning' ? 'Putting them back' : 'Not deleted yet'}</small>
            </span>
            <button type="button" ref={undoButton} onClick={undo} disabled={phase !== 'undo'}>
              <span className="ring">
                <svg viewBox="0 0 36 36" aria-hidden="true">
                  <circle cx="18" cy="18" r="15" />
                  <circle className="ring-left" cx="18" cy="18" r="15" strokeDasharray={RING} />
                </svg>
                <span className="seconds" aria-hidden="true">{undoSeconds}</span>
              </span>
              Undo
            </button>
          </div>
        ) : (
          <button type="button" className="bar delete" disabled={!picked.length} onClick={remove}>
            {picked.length ? <>Delete {countFiles(picked.length)}<span>{formatSize(sum(pickedFiles))}</span></> : 'Delete'}
          </button>
        )}
      </footer>

      <div className="layer"><BinBack /></div>
      <div className="layer" ref={between} aria-hidden="true" />
      <div className="layer"><BinFront /></div>
      <div className="layer" ref={above} aria-hidden="true" />

      <p className="sr-only" role="status">
        {phase === 'undo' && `${countFiles(binned.length)} in the bin. You have ${undoSeconds} seconds to undo.`}
        {phase === 'freed' && `${formatSize(sum(binnedFiles))} freed.`}
      </p>
    </section>
  );
}
