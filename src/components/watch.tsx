'use client'
import { useEffect, useState } from "react";
import { format as formatTime } from 'date-fns';

interface WatchProps extends React.HTMLAttributes<HTMLSpanElement> {
  tz?: number;
  format?: string;
}

export default function Watch(props: WatchProps) {
  const { format, tz = 0, ...rest } = props;
  const currentTime = useTimeWithTZ(tz);

  return (
    <span {...rest}>
      {currentTime ? formatTime(currentTime, format ?? 'HH:mm:ss') : '-'}
    </span>
  )
}

export function useTimeWithTZ(tz: number) {
  const [currentTime, setCurrentTime] = useState<Date | null>(null)

  useEffect(() => {
    if (window) { // to fix the hydration bug caused by the date changing
      const offset = tz * 60 * 60 * 1000;
      setCurrentTime(new Date(Date.now() + offset));
      const interval = setInterval(() => {
        setCurrentTime(new Date(Date.now() + offset))
      }, 1000)

      return () => clearInterval(interval)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return currentTime;
}
