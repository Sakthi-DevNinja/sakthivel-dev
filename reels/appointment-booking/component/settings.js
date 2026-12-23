// Change the words, sounds and vibrations here. Colours are at the top of AppointmentBooking.css.

export const language = 'en'; // for the names of days and months, and for 11:00 AM or 11:00

const format = (options) => {
  const formatter = new Intl.DateTimeFormat(language, options);
  return (date, time = '00:00') => formatter.format(new Date(`${date}T${time}`));
};
export const show = {
  month: format({ month: 'long' }),
  weekday: format({ weekday: 'long' }),
  shortWeekday: format({ weekday: 'short' }),
  day: format({ day: 'numeric' }),
  time: format({ hour: 'numeric', minute: '2-digit' }),
};

export const words = {
  summary: (service, minutes) => `${service}, ${minutes} minutes`,
  day: 'Day',
  time: 'Time',
  freeTimes: (count) => (count === 0 ? 'No free times' : `${count} free`),
  bookAnother: 'Book another',

  chooseTime: 'Choose a time',
  book: (day, time) => `Book ${day}, ${time}`,
  booking: (day, time) => `Booking ${day}, ${time}`,

  taken: (time) => `${time} was just taken`,
  nearest: (day, time) => `Nearest free: ${day}, ${time}`,
  nothingLeft: 'No other free times',
  takeNearest: 'Take it',

  failed: 'The visit was not booked',
  failedText: 'Your time is still selected',
  tryAgain: 'Try again',

  stamp: 'Booked',
  addToCalendar: 'Add to my calendar',
  added: 'Calendar file downloaded',

  // Read aloud by screen readers
  sound: 'Sound',
  spokenBooked: (day, time) => `Booked for ${day}, ${time}.`,
};

// What you hear and feel at each moment.
//   vibrate: milliseconds on, off, on (Android phones only)
//   notes:   each one slides from one pitch to another, in hertz
export const moments = {
  select: {
    vibrate: [12],
    notes: [{ from: 900, to: 1250, seconds: 0.06, volume: 0.05 }],
  },
  flip: {
    vibrate: [7],
    notes: [
      { from: 340, to: 760, seconds: 0.09, volume: 0.06, wave: 'triangle' },
      { from: 1500, to: 2100, seconds: 0.05, volume: 0.015, wave: 'triangle', wait: 0.02 },
    ],
  },
  book: {
    vibrate: [26],
    notes: [{ from: 420, to: 620, seconds: 0.12, volume: 0.09 }],
  },
  stamp: {
    vibrate: [45, 60, 20],
    notes: [
      { from: 170, to: 60, seconds: 0.2, volume: 0.32, wave: 'triangle' },
      { from: 700, to: 240, seconds: 0.05, volume: 0.08, wave: 'triangle' },
      { from: 659, to: 659, seconds: 0.45, volume: 0.06, wait: 0.24 },
      { from: 988, to: 988, seconds: 0.55, volume: 0.06, wait: 0.34 },
    ],
  },
  taken: {
    vibrate: [16, 45, 16],
    notes: [
      { from: 520, to: 420, seconds: 0.12, volume: 0.09 },
      { from: 390, to: 300, seconds: 0.18, volume: 0.09, wait: 0.13 },
    ],
  },
  failed: {
    vibrate: [60, 40, 60],
    notes: [
      { from: 240, to: 200, seconds: 0.14, volume: 0.12, wave: 'triangle' },
      { from: 190, to: 140, seconds: 0.22, volume: 0.12, wave: 'triangle', wait: 0.16 },
    ],
  },
  save: {
    vibrate: [24],
    notes: [{ from: 500, to: 1100, seconds: 0.16, volume: 0.07 }],
  },
};
