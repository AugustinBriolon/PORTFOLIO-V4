import { useEffect, useState } from 'react';
import { formatTimeWithGMT, type TimeWithGMT } from '@/utils/clock.utils';

const PARIS_TIMEZONE = 'Europe/Paris';

export interface LiveClocks {
  paris: TimeWithGMT;
  visitor: TimeWithGMT;
}

export function useLiveClocks(): LiveClocks {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const tick = () => setNow(new Date());
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return {
    paris: formatTimeWithGMT(now, PARIS_TIMEZONE),
    visitor: formatTimeWithGMT(now),
  };
}
