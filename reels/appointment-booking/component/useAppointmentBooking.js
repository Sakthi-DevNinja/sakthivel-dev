// What happens, and in which order:
//
//   choosing → booking ─→ booked ─→ choosing (Book another)
//                 ├─ someone was faster ─→ taken ─→ booking (the nearest free time)
//                 └─ no connection ─→ failed ─→ booking (try again)
//
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createAnimations } from './animations.js';
import { makeCalendarFile } from './calendarFile.js';
import { playSound, vibrate } from './feedback.js';

const moment = (date, time) => new Date(`${date}T${time}`).getTime();

export function useAppointmentBooking({ days, onBook, service, minutes, vibration }) {
  const [step, setStep] = useState('choosing');
  const [gone, setGone] = useState([]); // times that were taken while the page was open
  const isFree = (date, slot) => slot.free && !gone.includes(`${date} ${slot.time}`);
  const [date, setDate] = useState(() => (days.find((day) => day.slots.some((slot) => slot.free)) ?? days[0]).date);
  const [time, setTime] = useState(null);
  const [nearest, setNearest] = useState(null); // { date, time } to offer instead
  const [file, setFile] = useState(null); // { name, url } for the person's own calendar
  const [saved, setSaved] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const card = useRef(null);
  const mainButton = useRef(null); // Book, Try again or Add to my calendar
  const animations = useRef(null);

  // Answers and animations come later, so they read the newest values from here.
  const latest = useRef({});
  useLayoutEffect(() => { latest.current = { step, soundOn, vibration }; });

  const goTo = (next) => {
    latest.current.step = next; // right away, so a double click cannot book twice
    setStep(next);
  };

  const feedback = (name) => {
    if (latest.current.soundOn) playSound(name);
    if (latest.current.vibration) vibrate(name);
  };

  useLayoutEffect(() => {
    animations.current = createAnimations(card.current, feedback);
    return () => {
      animations.current.stop();
      animations.current = null;
    };
  }, []);

  // The calendar turns its pages to the chosen day.
  const dayIndex = Math.max(0, days.findIndex((day) => day.date === date));
  useLayoutEffect(() => { animations.current.showDay(dayIndex); }, [dayIndex]);

  // Free the memory of a file that is no longer needed.
  useEffect(() => () => { if (file) setTimeout(() => URL.revokeObjectURL(file.url), 60_000); }, [file]);

  const canChoose = step === 'choosing' || step === 'taken' || step === 'failed';

  const chooseDay = (next) => {
    if (!canChoose) return;
    feedback('select');
    setDate(next);
    setTime(null);
    goTo('choosing');
  };

  const chooseTime = (next) => {
    if (!canChoose) return;
    feedback('select');
    setTime(next);
    goTo('choosing');
  };

  const findNearest = (lost) => {
    const distance = (option) => Math.abs(moment(option.date, option.time) - moment(lost.date, lost.time));
    return days
      .flatMap((day) => day.slots.filter((slot) => isFree(day.date, slot)).map((slot) => ({ date: day.date, time: slot.time })))
      .filter((option) => distance(option) > 0)
      .sort((a, b) => distance(a) - distance(b))[0] ?? null;
  };

  const book = async (wanted) => {
    if (!['choosing', 'taken', 'failed'].includes(latest.current.step)) return;
    setDate(wanted.date);
    setTime(wanted.time);
    goTo('booking');
    feedback('book');
    animations.current.holdStamp();
    try {
      const answer = await onBook(wanted);
      if (!animations.current) return; // the card is no longer on the page
      if (answer === 'taken') {
        setGone((times) => [...times, `${wanted.date} ${wanted.time}`]);
        setNearest(findNearest(wanted));
        goTo('taken');
        feedback('taken');
        animations.current.putStampAway();
        return;
      }
      const made = makeCalendarFile({ service, minutes, ...wanted });
      animations.current.stamp(days.findIndex((day) => day.date === wanted.date), () => {
        setFile({ name: made.name, url: URL.createObjectURL(made) });
        goTo('booked');
        feedback('stamp');
      });
    } catch (error) {
      console.error('Booking failed:', error);
      if (!animations.current) return;
      goTo('failed');
      feedback('failed');
      animations.current.putStampAway();
    }
  };

  const bookAnother = () => {
    setGone((times) => [...times, `${date} ${time}`]);
    animations.current.reset();
    setTime(null);
    setFile(null);
    setSaved(false);
    goTo('choosing');
  };

  // Keyboard users stay on the main button when it changes.
  const lastStep = useRef(step);
  useEffect(() => {
    if (lastStep.current === step) return;
    lastStep.current = step;
    if (document.activeElement !== document.body) return;
    const next = mainButton.current?.disabled ? card.current.querySelector('.bok-day :checked') : mainButton.current;
    next?.focus({ preventScroll: true });
  }, [step]);

  return {
    card, mainButton,
    step, date, time, nearest, file, saved, soundOn, canChoose,
    isFree, chooseDay, chooseTime, book, bookAnother,
    // The browser saves the file by itself, because the button is a normal link.
    save: () => { feedback('save'); setSaved(true); },
    toggleSound: () => setSoundOn((on) => !on),
  };
}
