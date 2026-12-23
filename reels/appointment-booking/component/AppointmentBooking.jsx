import { useId } from 'react';
import Calendar from './Calendar.jsx';
import { show, words } from './settings.js';
import { useAppointmentBooking } from './useAppointmentBooking.js';
import './AppointmentBooking.css';

/**
 * Choose a day and a time, then book it.
 *
 * days         [{ date: '2027-01-12', slots: [{ time: '09:30', free: true }] }]
 * onBook       async ({ date, time }) => 'booked' or 'taken'
 *              Return 'taken' when someone else was faster. The nearest free time is offered.
 * service      'Dental check-up'      what people book
 * minutes      30                     how long it takes
 * title        'Book a visit'
 * vibration    true                   small vibrations on Android phones
 */
export default function AppointmentBooking({
  days,
  onBook,
  service = 'Dental check-up',
  minutes = 30,
  title = 'Book a visit',
  vibration = true,
}) {
  const id = useId();
  const {
    card, mainButton,
    step, date, time, nearest, file, saved, soundOn, canChoose,
    isFree, chooseDay, chooseTime, book, bookAnother, save, toggleSound,
  } = useAppointmentBooking({ days, onBook, service, minutes, vibration });

  const { slots } = days.find((day) => day.date === date);
  const freeCount = (day) => day.slots.filter((slot) => isFree(day.date, slot)).length;
  const dayName = show.shortWeekday(date);
  const timeName = time && show.time(date, time);

  return (
    <section className="bok" ref={card} data-step={step} aria-label={title}>
      <div className="bok-top">
        <div>
          <h2 className="bok-title">{title}</h2>
          <p className="bok-summary">{words.summary(service, minutes)}</p>
        </div>
        <button type="button" className="bok-sound" aria-label={words.sound} aria-pressed={soundOn} onClick={toggleSound}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" />
            <path d={soundOn ? 'M15.5 9a4.5 4.5 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11' : 'm16 9.5 5 5m0-5-5 5'} />
          </svg>
        </button>
      </div>

      <div className="bok-stage" aria-hidden="true">
        <div className="bok-place"><Calendar days={days} date={date} time={time} /></div>
      </div>

      <div className="bok-options">
        <fieldset className="bok-group" disabled={!canChoose}>
          <legend className="bok-label">{words.day}</legend>
          <div className="bok-days">
            {days.map((day) => (
              <label className="bok-day" key={day.date}>
                <input
                  type="radio"
                  name={`${id}-day`}
                  checked={day.date === date}
                  onChange={() => chooseDay(day.date)}
                  aria-label={`${show.weekday(day.date)}, ${show.day(day.date)} ${show.month(day.date)}, ${words.freeTimes(freeCount(day))}`}
                />
                <small>{show.shortWeekday(day.date)}</small>
                <strong>{show.day(day.date)}</strong>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="bok-group" disabled={!canChoose}>
          <legend className="bok-label">
            {words.time} <span className="bok-free">{words.freeTimes(freeCount({ date, slots }))}</span>
          </legend>
          <div className="bok-times">
            {slots.map((slot) => (
              <label className="bok-time" key={slot.time} data-time={slot.time} data-free={isFree(date, slot)}>
                <input
                  type="radio"
                  name={`${id}-time`}
                  checked={time === slot.time && step !== 'taken'}
                  disabled={!isFree(date, slot)}
                  onChange={() => chooseTime(slot.time)}
                />
                <span>{show.time(date, slot.time)}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {step === 'booked' && (
          <button type="button" className="bok-link" onClick={bookAnother}>{words.bookAnother}</button>
        )}
      </div>

      <div className="bok-bottom">
        {step === 'choosing' && (
          <button type="button" className="bok-bar bok-book" ref={mainButton} disabled={!time} onClick={() => book({ date, time })}>
            {time ? words.book(dayName, timeName) : words.chooseTime}
          </button>
        )}

        {step === 'booking' && (
          <div className="bok-bar bok-wait" ref={mainButton} tabIndex={-1}>
            <span className="bok-spinner" aria-hidden="true" />
            {words.booking(dayName, timeName)}
          </div>
        )}

        {step === 'taken' && (
          <div className="bok-bar bok-message">
            <span className="bok-bar-title">
              {words.taken(timeName)}
              <small>{nearest ? words.nearest(show.shortWeekday(nearest.date), show.time(nearest.date, nearest.time)) : words.nothingLeft}</small>
            </span>
            {nearest && (
              <button type="button" className="bok-light-button" ref={mainButton} onClick={() => book(nearest)}>
                {words.takeNearest}
              </button>
            )}
          </div>
        )}

        {step === 'failed' && (
          <div className="bok-bar bok-message">
            <span className="bok-bar-title">
              {words.failed}
              <small>{words.failedText}</small>
            </span>
            <button type="button" className="bok-light-button" ref={mainButton} onClick={() => book({ date, time })}>{words.tryAgain}</button>
          </div>
        )}

        {step === 'booked' && (
          <a className="bok-bar bok-done" ref={mainButton} href={file.url} download={file.name} onClick={save}>
            <svg className="bok-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d={saved ? 'm5 12.500 4.500 4.500L19 7.500' : 'M5 6.500h14v13H5zM5 10.500h14M9 4v4m6-4v4m-3 5v4m-2-2h4'} />
            </svg>
            {saved ? words.added : words.addToCalendar}
          </a>
        )}
      </div>

      <p className="bok-spoken" role="status">
        {step === 'booking' && words.booking(dayName, timeName)}
        {step === 'taken' && `${words.taken(timeName)}. ${nearest ? words.nearest(show.weekday(nearest.date), show.time(nearest.date, nearest.time)) : words.nothingLeft}.`}
        {step === 'failed' && `${words.failed}. ${words.failedText}.`}
        {step === 'booked' && words.spokenBooked(show.weekday(date), timeName)}
      </p>
    </section>
  );
}
