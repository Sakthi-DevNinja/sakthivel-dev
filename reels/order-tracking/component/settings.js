// Change the words, the sounds and the vibrations here.
// Colours are at the top of OrderTracking.css.

// The four stops on the road, in order. `step` in your order is one of these ids.
export const stops = [
  { id: 'packed', name: 'Packed', title: 'Your order is packed' },
  { id: 'onTheWay', name: 'On the way', title: 'On the way to you' },
  { id: 'near', name: 'Near you', title: 'Almost at your door' },
  { id: 'delivered', name: 'Delivered', title: 'Your order is here' },
];

export const words = {
  minutes: 'min',
  anyMoment: 'Any moment',
  delivered: 'Delivered',
  arrives: 'Arrives at',
  deliveredAt: 'Today at',
  late: (minutes) => `${minutes} min late`,
  reason: 'It takes longer than planned',
  lastUpdate: (minutes) => `Last update ${minutes} min ago`,
  rider: 'Your rider',
  call: 'Call',
  callRider: (name) => `Call ${name}`,
  door: 'Leave at my door',
  leftAtDoor: 'Left at your door',
  handedOver: 'Handed to you',
  doorNotSaved: 'Not saved. Try again.',
};

export const lateAfter = 2; // minutes: smaller changes are not called late
export const oldAfter = 2; // minutes without news before "Last update" is shown

// What you hear and feel at each moment.
//   vibrate: milliseconds on, off, on (Android phones only)
//   notes:   each one slides from one pitch to another, in hertz
export const moments = {
  onTheWay: {
    vibrate: [14, 60, 30],
    notes: [
      { from: 70, to: 150, seconds: 0.5, volume: 0.13, wave: 'triangle' },
      { from: 140, to: 300, seconds: 0.5, volume: 0.03, wave: 'sawtooth' },
    ],
  },
  late: {
    vibrate: [40, 60, 40],
    notes: [
      { from: 392, to: 392, seconds: 0.2, volume: 0.07 },
      { from: 311, to: 311, seconds: 0.38, volume: 0.07, wait: 0.18 },
    ],
  },
  near: {
    vibrate: [16, 90, 16],
    notes: [
      { from: 880, to: 880, seconds: 0.16, volume: 0.07, wave: 'triangle' },
      { from: 880, to: 880, seconds: 0.24, volume: 0.07, wave: 'triangle', wait: 0.17 },
    ],
  },
  delivered: {
    vibrate: [12, 1090, 35, 480, 60],
    notes: [
      { from: 260, to: 620, seconds: 0.3, volume: 0.05, wait: 0.75 },
      { from: 150, to: 60, seconds: 0.16, volume: 0.3, wave: 'triangle', wait: 1.22 },
      { from: 659, to: 659, seconds: 0.3, volume: 0.06, wait: 1.72 },
      { from: 988, to: 988, seconds: 0.5, volume: 0.06, wait: 1.84 },
    ],
  },
  tap: {
    vibrate: [12],
    notes: [{ from: 520, to: 760, seconds: 0.07, volume: 0.08, wave: 'triangle' }],
  },
};
