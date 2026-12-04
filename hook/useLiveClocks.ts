import { useEffect, useState } from 'react';
import { formatTimeWithGMT, type TimeWithGMT } from '@/utils/clock.utils';

const PARIS_TIMEZONE = 'Europe/Paris';
const PLACEHOLDER: TimeWithGMT = { time: '--:--:--', gmtStr: '' };

export interface LiveClocks {
  paris: TimeWithGMT;
  visitor: TimeWithGMT;
}

export function useLiveClocks(): LiveClocks {
  // The page is pre-rendered at build time, so the time is only known in the browser.
  // Start empty and fill it after mount to keep server and client HTML identical.
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  if (!now) return { paris: PLACEHOLDER, visitor: PLACEHOLDER };

  return {
    paris: formatTimeWithGMT(now, PARIS_TIMEZONE),
    visitor: formatTimeWithGMT(now),
  };
}
