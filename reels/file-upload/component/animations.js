// The movements made with GSAP (https://gsap.com).
// The rest is in FileUpload.css. Both read --level, from 0 to 1.
import gsap from 'gsap';
import { words } from './settings.js';

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function createAnimations(root) {
  const bars = new Map(); // key → { level, tween, time }

  return {
    // New files fall into the folder.
    dropIn(keys) {
      if (calm()) return;
      gsap.fromTo(root.querySelector('.upl-front'), { rotationX: -38 }, { rotationX: 0, duration: 0.9, delay: 0.15, ease: 'elastic.out(1, 0.45)', transformPerspective: 500, transformOrigin: '50% 100%', overwrite: true, clearProps: 'all' });
      const sheets = keys.slice(0, 3).map((key) => root.querySelector(`[data-paper="${key}"] .upl-sheet`)).filter(Boolean);
      gsap.fromTo(sheets, { y: -70, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: 'back.out(1.4)', clearProps: 'all' });
    },

    // A bar moves as long as the last part took, so it flows without steps.
    fill(key, level, step) {
      const row = root.querySelector(`[data-key="${key}"]`);
      const bar = bars.get(key) ?? { level: 0, time: 0 };
      const now = performance.now();
      const took = Math.min(1.2, Math.max(0.2, (now - bar.time) / 1000));
      const flowing = step === 'uploading' && bar.time;
      bar.time = step === 'uploading' ? now : 0;
      bar.tween?.kill();
      bars.set(key, bar);
      const draw = () => {
        row.style.setProperty('--level', bar.level);
        root.querySelector(`[data-paper="${key}"]`)?.style.setProperty('--level', bar.level);
        row.querySelector('.upl-percent').textContent = `${Math.floor(bar.level * 100 + 0.001)}%`;
      };
      bar.tween = gsap.to(bar, { level, duration: calm() ? 0 : flowing ? took : 0.3, ease: 'none', onUpdate: draw, onComplete: draw });
    },

    stop() {
      bars.forEach((bar) => bar.tween?.kill());
      gsap.killTweensOf(root.querySelectorAll('.upl-front, .upl-sheet'));
    },
  };
}

// The first look: the folder lands, opens, and the pictures jump out.
export function openFolder(folder) {
  if (calm()) return undefined;
  return gsap.timeline({ defaults: { clearProps: 'transform,opacity' } })
    .from(folder, { y: -60, scale: 0.7, opacity: 0, duration: 0.55, ease: 'back.out(1.6)' })
    .from(folder.querySelectorAll('.upl-sample svg'), { yPercent: 130, rotation: 0, duration: 0.95, stagger: 0.09, ease: 'elastic.out(1, 0.62)' }, 0.32)
    .from(folder.querySelector('.upl-front'), { rotationX: 0, transformPerspective: 500, duration: 0.9, ease: 'elastic.out(1, 0.5)' }, 0.32);
}

// The folder turns a little towards the mouse. --x and --y go from -1 to 1.
export function followPointer(folder) {
  if (calm() || !window.matchMedia('(hover: hover)').matches) return () => {};
  const area = folder.parentElement;
  const turn = (x, y) => gsap.to(folder, { '--x': x, '--y': y, duration: 0.7, ease: 'power3.out', overwrite: 'auto' });
  const move = (event) => {
    const box = area.getBoundingClientRect();
    turn(((event.clientX - box.left) / box.width) * 2 - 1, ((event.clientY - box.top) / box.height) * 2 - 1);
  };
  const leave = () => turn(0, 0);
  area.addEventListener('pointermove', move);
  area.addEventListener('pointerleave', leave);
  return () => {
    area.removeEventListener('pointermove', move);
    area.removeEventListener('pointerleave', leave);
    gsap.killTweensOf(folder);
  };
}

export function moveFolder(folder, before) {
  if (calm()) return;
  gsap.set(folder, { clearProps: 'transform,opacity' });
  const now = folder.getBoundingClientRect();
  gsap.from(folder, {
    x: before.left + before.width / 2 - now.left - now.width / 2,
    y: before.bottom - now.bottom,
    scale: before.width / now.width,
    transformOrigin: '50% 100%',
    duration: 0.7,
    ease: 'power3.inOut',
    clearProps: 'transform',
  });
}

// The live speed chart. It draws until every file is done, then stands still.
const SHOWN = 12; // seconds on the chart. It starts with 3 and grows.
export function drawSpeed(card, read) {
  const canvas = card.querySelector('canvas');
  const pen = canvas.getContext('2d');
  const number = card.querySelector('[data-now]');
  const left = card.querySelector('[data-left]');
  const colour = (name) => getComputedStyle(card).getPropertyValue(name).trim();
  const [good, bad] = [colour('--upl-folder'), colour('--upl-stop-light')];
  const sent = []; // { t, bytes }: what arrived in the last second
  const line = []; // { t, speed, off }
  let speed = 0;
  let top = 1;
  let told = 0;
  let quiet = 0;
  let last = performance.now();
  let frame;

  const draw = (now) => {
    const { width, height } = canvas.getBoundingClientRect();
    const scale = window.devicePixelRatio || 1;
    if (canvas.width !== Math.round(width * scale) || canvas.height !== Math.round(height * scale)) {
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
    }
    pen.setTransform(scale, 0, 0, scale, 0, 0);
    pen.clearRect(0, 0, width, height);
    const floor = height - 6;
    const shown = Math.min(SHOWN, Math.max(3, (now - (line[0]?.t ?? now)) / 1000));
    const x = (point) => width - 9 - ((now - point.t) / 1000 / shown) * (width - 9);
    const y = (point) => floor - (point.speed / top) * (floor - 14);
    pen.lineWidth = 1;
    pen.strokeStyle = 'rgb(255 255 255 / 0.12)';
    for (let i = 0; i < 4; i++) {
      const at = Math.round(14 + ((floor - 14) / 3) * i) + 0.5;
      pen.beginPath();
      pen.moveTo(0, at);
      pen.lineTo(width, at);
      pen.stroke();
    }
    if (line.length < 2) return;

    // One piece for each stretch with or without internet
    pen.lineWidth = 3.5;
    pen.lineJoin = pen.lineCap = 'round';
    for (let from = 0; from < line.length - 1;) {
      let to = from + 1;
      while (to < line.length - 1 && line[to].off === line[from].off) to++;
      const tone = line[from].off ? bad : good;
      const piece = new Path2D();
      for (let i = from; i <= to; i++) piece.lineTo(x(line[i]), y(line[i]));
      const area = new Path2D(piece);
      area.lineTo(x(line[to]), floor);
      area.lineTo(x(line[from]), floor);
      const fade = pen.createLinearGradient(0, 0, 0, height);
      fade.addColorStop(0, tone);
      fade.addColorStop(1, 'transparent');
      pen.globalAlpha = 0.45;
      pen.fillStyle = fade;
      pen.fill(area);
      pen.globalAlpha = 1;
      pen.strokeStyle = tone;
      pen.stroke(piece);
      from = to;
    }
    const end = line[line.length - 1];
    pen.fillStyle = '#fff';
    pen.beginPath();
    pen.arc(x(end), y(end), 5.5, 0, 7);
    pen.fill();
  };

  const tick = (now) => {
    const { state, sent: bytes, size } = read();
    const passed = Math.min(0.1, (now - last) / 1000);
    last = now;
    sent.push({ t: now, bytes });
    while (now - sent[0].t > 1000) sent.shift();
    const wanted = state === 'uploading' ? Math.max(0, bytes - sent[0].bytes) : 0;
    speed += (wanted - speed) * (1 - Math.exp(-passed * (wanted < speed ? 7 : 3.5)));
    top = Math.max(top, speed * 1.12);
    if (!line.length || now - line[line.length - 1].t > 50) line.push({ t: now, speed, off: state === 'offline' });
    while (now - line[0].t > (SHOWN + 1) * 1000) line.shift();
    draw(now);

    if (now - told > 250) {
      told = now;
      number.textContent = words.perSecond(speed < 5e4 ? 0 : (speed / 1e6).toFixed(speed < 1e7 ? 1 : 0));
      left.textContent = state === 'uploading' && speed > 1e5 ? words.timeLeft(Math.max(1, Math.ceil((size - bytes) / speed))) : words.chart[state];
    }
    quiet = state === 'uploading' || state === 'offline' || speed > 2e4 ? 0 : quiet + passed;
    frame = quiet > 0.4 ? setTimeout(rest, 200) : requestAnimationFrame(tick);
  };

  // Nothing moves: look again five times a second.
  const rest = () => {
    const { state } = read();
    if (canvas.width !== Math.round(canvas.getBoundingClientRect().width * (window.devicePixelRatio || 1))) draw(last); // the space changed
    if (state === 'uploading' || state === 'offline') {
      line.length = sent.length = quiet = 0;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    } else frame = setTimeout(rest, 200);
  };
  frame = requestAnimationFrame(tick);
  return () => { cancelAnimationFrame(frame); clearTimeout(frame); };
}
