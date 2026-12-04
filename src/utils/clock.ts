export interface TimeWithGMT {
  time: string;
  gmtStr: string;
}

// Building a formatter is the costly part and the clocks tick every second: build each one once.
const formatters = new Map<string | undefined, Intl.DateTimeFormat>();

function formatterFor(timeZone?: string): Intl.DateTimeFormat {
  let formatter = formatters.get(timeZone);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat('en-GB', {
      timeZone,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
      timeZoneName: 'shortOffset',
    });
    formatters.set(timeZone, formatter);
  }
  return formatter;
}

/** Formats a time for a zone, or for the visitor's own zone when none is given. */
export function formatTimeWithGMT(date: Date, timeZone?: string): TimeWithGMT {
  const parts = formatterFor(timeZone).formatToParts(date);
  let time = '';
  let gmtStr = '';
  for (const p of parts) {
    if (p.type === 'hour') time = `${p.value}:`;
    else if (p.type === 'minute') time += `${p.value}:`;
    else if (p.type === 'second') time += p.value;
    else if (p.type === 'timeZoneName') gmtStr = p.value;
  }
  if (!gmtStr) {
    const offsetMin = -date.getTimezoneOffset();
    const h = Math.round(offsetMin / 60);
    gmtStr = `GMT${h >= 0 ? '+' : ''}${h}`;
  }
  return { time: time.replace(/\u200E|\u200F/g, ''), gmtStr };
}
