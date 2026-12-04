export interface TimeWithGMT {
  time: string;
  gmtStr: string;
}

export function formatTimeWithGMT(date: Date, timeZone?: string): TimeWithGMT {
  const opts: Intl.DateTimeFormatOptions = {
    timeZone: timeZone ?? Intl.DateTimeFormat().resolvedOptions().timeZone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
    timeZoneName: 'shortOffset',
  };
  const formatter = new Intl.DateTimeFormat('en-GB', opts);
  const parts = formatter.formatToParts(date);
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
