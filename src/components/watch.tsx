'use client'
import { useEffect, useState } from "react";
import { format as formatTime } from 'date-fns';

interface WatchProps extends React.HTMLAttributes<HTMLSpanElement> {
  locale?: string;
  format?: string;
}

export default function Watch(props: WatchProps) {
  const { format, ...rest } = props;
  const [currentTime, setCurrentTime] = useState<Date | null>(null)

  useEffect(() => {
    if (window) { // to fix the hydration bug caused by the date changing
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setCurrentTime(new Date());
      const interval = setInterval(() => {
        setCurrentTime(new Date())
      }, 1000)

      return () => clearInterval(interval)
    }
  }, [])

  return (
    <span {...rest}>
      {currentTime ? formatTime(currentTime, format ?? 'HH:mm:ss') : '-'}
    </span>
  )
}
