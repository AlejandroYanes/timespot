'use client'
import { useEffect, useState } from "react";
import { format as formatTime } from 'date-fns';
import useHourStyle from "@/hooks/use-hour-style";

interface WatchProps extends React.HTMLAttributes<HTMLSpanElement> {
  tz?: number;
  format?: string;
}

export default function Watch(props: WatchProps) {
  const { format, tz = 0, ...rest } = props;
  const currentTime = useTimeWithTZ(tz);
  const { hourStyle } = useHourStyle();
  const defaultFormat = hourStyle === '12h' ? 'hh:mm:ssa' : 'HH:mm:ss';

  return (
    <span {...rest}>
      {currentTime ? formatTime(currentTime, format ?? defaultFormat) : '-'}
    </span>
  )
}

// TODO: implement an interval to reduce the setState calls when the seconds are not required
export function useTimeWithTZ(tz: number, interval: 'seconds' | 'minutes' = 'seconds') {
  const [currentTime, setCurrentTime] = useState<Date | null>(null)

  useEffect(() => {
    if (window) { // to fix the hydration bug caused by the date changing
      const offset = tz * 60 * 60 * 1000;
      setCurrentTime(new Date(Date.now() + offset));

      const intervalRef = setInterval(() => {
        setCurrentTime(new Date(Date.now() + offset))
      }, interval === 'seconds' ? 1000 : 60000)

      return () => clearInterval(intervalRef)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return currentTime;
}
