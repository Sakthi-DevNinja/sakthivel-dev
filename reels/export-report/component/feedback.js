// Plays the sound and vibration of a moment. The list of moments is in settings.js.
import { moments } from './settings.js';

let audio;

function playNote({ from, to, seconds, volume, wave = 'sine', wait = 0 }) {
  const start = audio.currentTime + wait;
  const end = start + seconds;
  const note = audio.createOscillator();
  const loudness = audio.createGain();

  note.type = wave;
  note.frequency.setValueAtTime(from, start);
  note.frequency.exponentialRampToValueAtTime(to, end);
  loudness.gain.setValueAtTime(0.0001, start);
  loudness.gain.exponentialRampToValueAtTime(volume, start + 0.005);
  loudness.gain.exponentialRampToValueAtTime(0.0001, end);

  note.connect(loudness).connect(audio.destination);
  note.start(start);
  note.stop(end);
}

export function playSound(moment) {
  audio ??= new AudioContext();
  if (audio.state === 'suspended') audio.resume();
  moments[moment].notes.forEach(playNote);
}

export function vibrate(moment) {
  const tapped = navigator.userActivation?.hasBeenActive ?? true; // browsers need one tap first
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (navigator.vibrate && tapped && !calm) navigator.vibrate(moments[moment].vibrate);
}
