// Makes the small .ics file that Google Calendar, Apple Calendar and Outlook can open.

const two = (number) => String(number).padStart(2, '0');
const stamp = (date) =>
  `${date.getFullYear()}${two(date.getMonth() + 1)}${two(date.getDate())}T${two(date.getHours())}${two(date.getMinutes())}00`;
const clean = (text) => text.replace(/[\\;,]/g, '\\$&').replace(/\r?\n/g, '\\n');

export function makeCalendarFile({ service, minutes, date, time }) {
  const start = new Date(`${date}T${time}`);
  const end = new Date(start.getTime() + minutes * 60_000);
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Appointment booking//EN',
    'BEGIN:VEVENT',
    `UID:${date}-${time.replace(':', '')}-${Math.random().toString(36).slice(2)}`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g, '')}`,
    `DTSTART:${stamp(start)}`,
    `DTEND:${stamp(end)}`,
    `SUMMARY:${clean(service)}`,
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ];
  return new File([lines.join('\r\n')], 'appointment.ics', { type: 'text/calendar' });
}
