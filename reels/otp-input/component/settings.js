// Change the words, the sounds and the vibrations here.
// Colours are at the top of OtpInput.css.

export const words = {
  title: 'Enter your code',
  sentTo: (address) => `Sent to ${address}`,
  change: 'Change',
  label: (length) => `${length}-digit code`,
  paste: 'Paste code',
  pasteBlocked: 'Press and hold the boxes, then choose Paste.',
  nothingToPaste: (length) => `Copy the ${length}-digit code first, then paste it here.`,

  hint: 'Type it, paste it, or let your phone fill it.',
  checking: 'Checking',
  wrong: 'This code is not right. Try again.',
  open: 'You are verified',
  noConnection: 'No connection. Your code is still here.',
  tryAgain: 'Check again',
  wait: (time) => `Too many tries. Try again in ${time}.`,

  newCodeIn: 'New code',
  sendAgain: 'Send again',
  sending: 'Sending',
  sent: 'A new code is on the way.',
  notSent: 'The new code was not sent. Try again.',

  // Read aloud by screen readers
  spokenTimer: (seconds) => `You can ask for a new code in ${seconds} seconds`,
};

export const showTime = (seconds) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;

// Six tiles landing one after the other
const landing = Array.from({ length: 6 }, (_, i) => ({
  from: 420 + i * 60, to: 240 + i * 34, seconds: 0.07, volume: 0.13, wave: 'triangle', wait: 0.42 + i * 0.075,
}));

// What you hear and feel at each moment.
//   vibrate: milliseconds on, off, on (Android phones only)
//   notes:   each one slides from one pitch to another, in hertz
export const moments = {
  type: {
    vibrate: [12],
    notes: [{ from: 460, to: 260, seconds: 0.06, volume: 0.12, wave: 'triangle' }],
  },
  paste: {
    vibrate: [10, 410, 10, 65, 10, 65, 10, 65, 10, 65, 10, 65, 16],
    notes: [{ from: 300, to: 900, seconds: 0.26, volume: 0.05 }, ...landing],
  },
  wrong: {
    vibrate: [55, 45, 55],
    notes: [
      { from: 240, to: 190, seconds: 0.13, volume: 0.13, wave: 'triangle' },
      { from: 185, to: 130, seconds: 0.22, volume: 0.13, wave: 'triangle', wait: 0.15 },
    ],
  },
  open: {
    vibrate: [18, 640, 55],
    notes: [
      { from: 500, to: 260, seconds: 0.3, volume: 0.05 },
      { from: 170, to: 70, seconds: 0.16, volume: 0.3, wave: 'triangle', wait: 0.66 },
      { from: 784, to: 784, seconds: 0.35, volume: 0.05, wait: 0.74 },
      { from: 1175, to: 1175, seconds: 0.55, volume: 0.05, wait: 0.84 },
    ],
  },
  send: {
    vibrate: [22],
    notes: [{ from: 340, to: 1100, seconds: 0.22, volume: 0.07 }],
  },
};
