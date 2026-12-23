// Change the words, the money format, the sounds and the vibrations here.
// Colours are at the top of CouponApply.css.

const money = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0, maximumFractionDigits: 2 });
export const show = (amount) => money.format(amount).replace('-', '−');

export const words = {
  form: 'Coupon',
  code: 'Coupon code',
  hint: 'Type a code or pick a ticket',
  apply: 'Apply',
  checking: 'Checking',
  applied: 'Coupon applied',
  saving: (amount) => `You save ${amount}`,
  saved: 'saved',
  remove: 'Remove',
  noConnection: 'No connection. Try again.',

  discount: 'Discount',
  total: 'To pay',

  // Read aloud by screen readers
  use: (code, title) => `Use ${code}, ${title}`,
  spokenApplied: (saved, total) => `Coupon applied. You save ${saved}. To pay: ${total}.`,
};

// The small ticks of a ticket tearing along its holes
const tear = Array.from({ length: 9 }, (_, i) => ({
  from: 1500 + i * 130, to: 700 + i * 60, seconds: 0.022, volume: 0.05, wave: 'square', wait: i * 0.024,
}));

// What you hear and feel at each moment.
//   vibrate: milliseconds on, off, on (Android phones only)
//   notes:   each one slides from one pitch to another, in hertz
export const moments = {
  pick: {
    vibrate: [12],
    notes: [{ from: 620, to: 980, seconds: 0.07, volume: 0.06, wave: 'triangle' }],
  },
  check: {
    vibrate: [24],
    notes: [{ from: 380, to: 560, seconds: 0.1, volume: 0.08 }],
  },
  tear: {
    vibrate: [8, 14, 8, 14, 8, 14, 30],
    notes: tear,
  },
  land: {
    vibrate: [40, 50, 18],
    notes: [
      { from: 190, to: 80, seconds: 0.14, volume: 0.28, wave: 'triangle' },
      { from: 784, to: 784, seconds: 0.35, volume: 0.05, wait: 0.08 },
      { from: 1175, to: 1175, seconds: 0.5, volume: 0.05, wait: 0.17 },
    ],
  },
  refused: {
    vibrate: [55, 45, 55],
    notes: [
      { from: 260, to: 215, seconds: 0.13, volume: 0.12, wave: 'triangle' },
      { from: 200, to: 150, seconds: 0.2, volume: 0.12, wave: 'triangle', wait: 0.15 },
    ],
  },
  remove: {
    vibrate: [18],
    notes: [{ from: 900, to: 420, seconds: 0.14, volume: 0.06 }],
  },
};
