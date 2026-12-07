export interface CalendarEventInput {
  title: string;
  description: string;
  location: string;
  dateIso: string; // YYYY-MM-DD
  timeRange: string; // e.g. "09:30 AM – 12:30 PM" or "10:00 AM"
}

function parseStartEndDates(dateIso: string, timeRange: string): { start: Date; end: Date } {
  let start = new Date(`${dateIso}T09:00:00`);
  if (Number.isNaN(start.getTime())) start = new Date();
  let end = new Date(start.getTime() + 45 * 60 * 1000);

  const matches = timeRange.match(/(\d{1,2}):(\d{2})\s*(AM|PM)?/gi);
  if (matches && matches.length >= 1) {
    const applyTime = (base: Date, token: string): Date => {
      const m = token.match(/(\d{1,2}):(\d{2})\s*(AM|PM)?/i);
      if (!m) return base;
      let hours = parseInt(m[1], 10);
      const mins = parseInt(m[2], 10);
      const meridiem = m[3]?.toUpperCase();
      if (meridiem === 'PM' && hours < 12) hours += 12;
      if (meridiem === 'AM' && hours === 12) hours = 0;
      const d = new Date(base.getTime());
      d.setHours(hours, mins, 0, 0);
      return d;
    };
    start = applyTime(start, matches[0]);
    end = matches.length >= 2
      ? applyTime(start, matches[1])
      : new Date(start.getTime() + 45 * 60 * 1000);
  }
  return { start, end };
}

function toGoogleCalendarTimestamp(date: Date): string {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

export function buildGoogleCalendarUrl(event: CalendarEventInput): string {
  const { start, end } = parseStartEndDates(event.dateIso, event.timeRange);
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: event.title,
    dates: `${toGoogleCalendarTimestamp(start)}/${toGoogleCalendarTimestamp(end)}`,
    details: event.description,
    location: event.location,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function downloadIcsFile(event: CalendarEventInput): void {
  const { start, end } = parseStartEndDates(event.dateIso, event.timeRange);

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Psychiatrist Clinic//Appointment//EN',
    'BEGIN:VEVENT',
    `UID:${Date.now()}@clinic-booking`,
    `DTSTAMP:${toGoogleCalendarTimestamp(new Date())}`,
    `DTSTART:${toGoogleCalendarTimestamp(start)}`,
    `DTEND:${toGoogleCalendarTimestamp(end)}`,
    `SUMMARY:${event.title.replace(/\n/g, ' ')}`,
    `DESCRIPTION:${event.description.replace(/\n/g, '\\n')}`,
    `LOCATION:${event.location.replace(/\n/g, ' ')}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `appointment-${event.dateIso}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
