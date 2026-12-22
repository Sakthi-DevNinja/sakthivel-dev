// Change the words, sounds and vibrations here. Colours are at the top of DeleteWithUndo.css.

export const words = {
  choose: 'Choose what to delete',
  selected: (count) => `${count} selected`,
  selectAll: 'Select all',
  clear: 'Clear',

  files: (count) => (count === 1 ? '1 file' : `${count} files`),
  delete: 'Delete',
  inBin: (files) => `${files} in bin`,
  waiting: 'Not deleted yet',
  returning: 'Putting them back',
  undo: 'Undo',
  freed: (size) => `${size} freed`,

  nothingLeft: 'Nothing left to delete',
  emptyTitle: 'All clean',
  emptyText: 'New downloads will show up here.',

  // Read aloud by screen readers
  sound: 'Sound',
  spokenWait: (files, seconds) => `${files} in the bin. You have ${seconds} seconds to undo.`,
};

// What you hear and feel at each moment.
//   vibrate: milliseconds on, off, on (Android phones only)
//   notes:   each one slides from one pitch to another, in hertz
export const moments = {
  select: {
    vibrate: [12],
    notes: [{ from: 900, to: 1250, seconds: 0.06, volume: 0.05 }],
  },
  land: {
    vibrate: [24],
    notes: [
      { from: 190, to: 85, seconds: 0.16, volume: 0.22 },
      { from: 1500, to: 700, seconds: 0.04, volume: 0.04, wave: 'triangle' },
    ],
  },
  close: {
    vibrate: [40],
    notes: [
      { from: 260, to: 120, seconds: 0.1, volume: 0.16, wave: 'triangle' },
      { from: 2100, to: 1500, seconds: 0.05, volume: 0.03 },
    ],
  },
  undo: {
    vibrate: [16, 45, 16],
    notes: [
      { from: 420, to: 840, seconds: 0.2, volume: 0.09 },
      { from: 630, to: 1260, seconds: 0.22, volume: 0.05, wait: 0.07 },
    ],
  },
  deleted: {
    vibrate: [18, 60, 45],
    notes: [
      { from: 659, to: 659, seconds: 0.45, volume: 0.07 },
      { from: 831, to: 831, seconds: 0.45, volume: 0.07, wait: 0.08 },
      { from: 988, to: 988, seconds: 0.45, volume: 0.07, wait: 0.16 },
    ],
  },
};
