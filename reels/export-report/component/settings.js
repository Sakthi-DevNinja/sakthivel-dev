// Change the words, sounds and vibrations here. Colours are at the top of ExportReport.css.

export const words = {
  summary: (report, period) => `${report}, ${period.toLowerCase()}`,
  fileType: 'File type',
  period: 'Period',
  export: 'Export',
  newReport: 'New report',

  making: (type) => `Making your ${type}`,
  cancel: 'Cancel',
  cancelled: 'Cancelled',

  failed: 'The report was not made',
  failedText: 'Nothing was downloaded',
  tryAgain: 'Try again',

  download: 'Download',
  downloading: 'Download started',

  // Read aloud by screen readers
  sound: 'Sound',
  spokenReady: (type) => `Your ${type} report is ready to download.`,
};

// The file types people can choose. The colour is used on the small file and on the paper.
export const types = {
  pdf: { label: 'PDF', note: 'To print or send', colour: '#e5253d' },
  excel: { label: 'Excel', note: 'To edit', colour: '#12834a' },
  csv: { label: 'CSV', note: 'For other apps', colour: '#a35a00' },
};

// What you hear and feel at each moment.
//   vibrate: milliseconds on, off, on (Android phones only)
//   notes:   each one slides from one pitch to another, in hertz
export const moments = {
  select: {
    vibrate: [12],
    notes: [{ from: 900, to: 1250, seconds: 0.06, volume: 0.05 }],
  },
  start: {
    vibrate: [26],
    notes: [
      { from: 180, to: 320, seconds: 0.2, volume: 0.14, wave: 'triangle' },
      { from: 1300, to: 900, seconds: 0.04, volume: 0.04 },
    ],
  },
  line: {
    vibrate: [7],
    notes: [
      { from: 150, to: 205, seconds: 0.13, volume: 0.09, wave: 'triangle' },
      { from: 620, to: 540, seconds: 0.05, volume: 0.025, wave: 'triangle' },
    ],
  },
  ready: {
    vibrate: [18, 60, 45],
    notes: [
      { from: 523, to: 523, seconds: 0.45, volume: 0.07 },
      { from: 659, to: 659, seconds: 0.45, volume: 0.07, wait: 0.08 },
      { from: 880, to: 880, seconds: 0.5, volume: 0.07, wait: 0.16 },
    ],
  },
  cancel: {
    vibrate: [16, 45, 16],
    notes: [{ from: 520, to: 210, seconds: 0.24, volume: 0.09 }],
  },
  failed: {
    vibrate: [60, 40, 60],
    notes: [
      { from: 240, to: 200, seconds: 0.14, volume: 0.12, wave: 'triangle' },
      { from: 190, to: 140, seconds: 0.22, volume: 0.12, wave: 'triangle', wait: 0.16 },
    ],
  },
  download: {
    vibrate: [24],
    notes: [
      { from: 420, to: 260, seconds: 0.16, volume: 0.09 },
      { from: 300, to: 1500, seconds: 0.55, volume: 0.07, wait: 0.2 },
    ],
  },
};
