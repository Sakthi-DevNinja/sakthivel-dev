// Short sounds made in the browser, so there are no audio files to load.
let ctx;
const now = () => {
  ctx ??= new AudioContext();
  if (ctx.state === 'suspended') ctx.resume();
  return ctx.currentTime;
};

function tone(from, to, seconds, volume, type = 'sine', delay = 0) {
  const t = now() + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(from, t);
  osc.frequency.exponentialRampToValueAtTime(to, t + seconds);
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(volume, t + 0.005);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + seconds);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t);
  osc.stop(t + seconds);
}

export const sounds = {
  pick: () => tone(900, 1250, 0.06, 0.05),
  drop: () => { tone(190, 85, 0.16, 0.22); tone(1500, 700, 0.04, 0.04, 'triangle'); },
  lid: () => { tone(260, 120, 0.1, 0.16, 'triangle'); tone(2100, 1500, 0.05, 0.03); },
  undo: () => { tone(420, 840, 0.2, 0.09); tone(630, 1260, 0.22, 0.05, 'sine', 0.07); },
  done: () => [659, 831, 988].forEach((hz, i) => tone(hz, hz, 0.45, 0.07, 'sine', i * 0.08)),
};
