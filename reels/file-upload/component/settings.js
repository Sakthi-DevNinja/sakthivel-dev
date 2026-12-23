// Change the words, the sounds and the vibrations here.
// Colours are at the top of FileUpload.css.

export const TOGETHER = 3; // how many files upload at the same time

export const ROWS = 4; // new and older files in the list. More new files make it longer.

export const kinds = {
  photos: { colour: '#ff4f7b', test: (type) => type.startsWith('image/') },
  videos: { colour: '#7a3ff2', test: (type) => type.startsWith('video/') },
  documents: { colour: '#1f7bff', test: () => true }, // everything else
};
export const kindOf = (type) => Object.keys(kinds).find((name) => kinds[name].test(type));

const units = ['B', 'KB', 'MB', 'GB', 'TB'];
export const showSize = (bytes) => {
  const step = bytes < 1 ? 0 : Math.min(units.length - 1, Math.floor(Math.log10(bytes) / 3));
  const amount = bytes / 1000 ** step;
  return `${Number(amount.toFixed(amount < 10 ? 1 : 0))} ${units[step]}`;
};

export const words = {
  form: 'File upload',
  title: 'Drop your files here',
  add: 'Choose files',
  addMore: 'Add more files',
  addLimit: (size) => `Up to ${size} each`,
  dropNow: 'Let go to add them',

  // Under each name
  waiting: 'Waiting',
  uploading: (sent, size) => `${sent} of ${size}`,
  offline: (percent) => `Stopped at ${percent}%`,
  paused: 'Paused',
  done: 'Uploaded',

  // Above the list
  progress: (done, all) => `${done} of ${all} uploaded`,
  noInternet: 'No internet. Files continue from here when it is back.',
  allPaused: 'Paused. Nothing is lost.',
  stopped: (some) => (some === 1 ? '1 file stopped' : `${some} files stopped`),
  allDone: (all) => (all === 1 ? 'Your file is uploaded' : `All ${all} files are uploaded`),

  // The panels
  kinds: 'Show',
  kind: { all: 'All files', photos: 'Photos', videos: 'Videos', documents: 'Documents' },
  recent: 'Recent files',
  nothing: 'Nothing here yet',
  week: 'Last 7 days',
  speed: 'Upload speed',
  perSecond: (amount) => `${amount} MB/s`,
  timeLeft: (seconds) => (seconds < 60 ? `${seconds} s left` : `${Math.ceil(seconds / 60)} min left`),
  chart: { uploading: 'Starting', offline: 'No internet', paused: 'Paused', refused: 'Stopped', done: 'All done' },
  full: 'full',
  free: (total) => `free of ${total}`,

  pause: (name) => `Pause ${name}`,
  resume: (name) => `Continue ${name}`,
  retry: (name) => `Try ${name} again`,
  remove: (name) => `Remove ${name}`,

  tooBig: (name, size) => `${name} is too big. The limit is ${size}.`,
  wrongType: (name) => `${name} is not a file type we can take.`,
  tooMany: (most) => `You can add up to ${most} files.`,
};

// What you hear and feel at each moment.
//   vibrate: milliseconds on, off, on (Android phones only)
//   notes:   each one slides from one pitch to another, in hertz
export const moments = {
  add: {
    vibrate: [14],
    notes: [
      { from: 420, to: 900, seconds: 0.09, volume: 0.12 },
      { from: 520, to: 1150, seconds: 0.09, volume: 0.09, wait: 0.11 },
    ],
  },
  lost: {
    vibrate: [30, 50, 45],
    notes: [
      { from: 520, to: 500, seconds: 0.12, volume: 0.12, wave: 'triangle' },
      { from: 350, to: 300, seconds: 0.24, volume: 0.12, wave: 'triangle', wait: 0.14 },
    ],
  },
  back: {
    vibrate: [20, 40, 34],
    notes: [
      { from: 440, to: 450, seconds: 0.12, volume: 0.11 },
      { from: 660, to: 680, seconds: 0.22, volume: 0.11, wait: 0.12 },
    ],
  },
  pause: {
    vibrate: [18],
    notes: [{ from: 520, to: 340, seconds: 0.12, volume: 0.1 }],
  },
  done: {
    vibrate: [36, 40, 16],
    notes: [
      { from: 210, to: 90, seconds: 0.11, volume: 0.26, wave: 'triangle', wait: 0.32 },
      { from: 880, to: 880, seconds: 0.32, volume: 0.05, wait: 0.4 },
      { from: 1318, to: 1318, seconds: 0.45, volume: 0.05, wait: 0.48 },
    ],
  },
  remove: {
    vibrate: [22],
    notes: [{ from: 760, to: 300, seconds: 0.15, volume: 0.08 }],
  },
  refused: {
    vibrate: [55, 45, 55],
    notes: [
      { from: 260, to: 215, seconds: 0.13, volume: 0.12, wave: 'triangle' },
      { from: 200, to: 150, seconds: 0.2, volume: 0.12, wave: 'triangle', wait: 0.15 },
    ],
  },
};
