# Appointment booking

People choose a day and a free time on a desk calendar, and a rubber stamp books
it. If someone else was faster, the nearest free time is offered.

## 1. See it

Double-click **open-me.html**. Nothing to install. Choose 11:00 AM to see what
happens when a time was just taken.

## 2. Put it in your React project

Install the one package it needs:

    npm install gsap

Copy the **component** folder into your project, then use it:

    import AppointmentBooking from './component/AppointmentBooking.jsx';

    const days = [
      { date: '2027-01-12', slots: [{ time: '09:30', free: true }, { time: '10:00', free: false }] },
      { date: '2027-01-13', slots: [{ time: '11:00', free: true }] },
    ];

    async function bookVisit({ date, time }) {
      const answer = await fetch('/api/visits', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ date, time }),
      });
      if (answer.status === 409) return 'taken'; // someone else was faster
      if (!answer.ok) throw new Error('Booking failed');
      return 'booked';
    }

    <AppointmentBooking days={days} onBook={bookVisit} />

Your server must check that the time is still free. The component only shows the
answer. Dates and times are shown exactly as you give them, without changing the
time zone.

In Next.js, add `'use client'` at the top of `AppointmentBooking.jsx`.

## 3. Change it

| I want to change             | Open                                      |
| ---------------------------- | ----------------------------------------- |
| The colours                  | top of `component/AppointmentBooking.css` |
| The words or the language    | `component/settings.js`                   |
| Sounds and vibration         | `component/settings.js`                   |
| How things move              | `component/animations.js`                 |
| The file for the calendar    | `component/calendarFile.js`               |

| Option      | Default             | What it does                                   |
| ----------- | ------------------- | ---------------------------------------------- |
| `service`   | `'Dental check-up'` | What people book                               |
| `minutes`   | `30`                | How long it takes                              |
| `title`     | `'Book a visit'`    | The heading                                    |
| `vibration` | `true`              | Small vibrations. Android only, not on iPhones |

## 4. What is in the folder

    open-me.html                 the finished component, ready to try
    component/                   copy this folder
      AppointmentBooking.jsx       what you see on screen
      AppointmentBooking.css       how it looks
      settings.js                  words, language, sounds and vibrations
      useAppointmentBooking.js     what happens after each click
      animations.js                how things move
      Calendar.jsx                 the calendar and the stamp
      calendarFile.js              makes the file for "Add to my calendar"
      feedback.js                  plays the sounds
    example/                     a page that uses it (npm install, then npm start)

To see what an error looks like, run the example and add `?fail` to the address.

## Credit

Idea by Sakthivel S, built with AI-assisted development.
https://iamsakthi.in/components/appointment-booking/
Free to use in your own and client projects (MIT licence).
