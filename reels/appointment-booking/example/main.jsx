import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import AppointmentBooking from '../component/AppointmentBooking.jsx';
import AutoPlay from './AutoPlay.jsx';
import './page.css';

const TIMES = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '14:00', '15:30'];
const BUSY = [
  ['09:00', '10:30', '14:00'],
  ['09:30', '10:30'],
  ['09:00', '09:30', '10:30', '15:30'],
  ['10:30', '14:00'],
  ['09:00', '10:00', '10:30', '11:30'],
];

// The next five working days, starting tomorrow. In your app these come from your server.
function nextDays() {
  const day = new Date();
  return BUSY.map((busy) => {
    do day.setDate(day.getDate() + 1); while (day.getDay() % 6 === 0);
    const two = (number) => String(number).padStart(2, '0');
    return {
      date: `${day.getFullYear()}-${two(day.getMonth() + 1)}-${two(day.getDate())}`,
      slots: TIMES.map((time) => ({ time, free: !busy.includes(time) })),
    };
  });
}
const days = nextDays();

// Pretends to be a server. Someone else always takes 11:00 first, so you can see what happens then.
// Open the page with ?fail to see what an error looks like.
async function bookVisit({ time }) {
  await new Promise((done) => { setTimeout(done, 1100); });
  if (window.location.search === '?fail') throw new Error('No connection');
  return time === '11:00' ? 'taken' : 'booked';
}

function Example() {
  const [round, setRound] = useState(0);
  return (
    <>
      <AppointmentBooking key={round} days={days} onBook={bookVisit} />
      {window.location.search === '?demo' && <AutoPlay onEnd={() => setRound((n) => n + 1)} />}
    </>
  );
}

createRoot(document.getElementById('page')).render(<Example />);
