import { atom, useAtom } from "jotai";
import { useEffect } from "react";

type HourStyle = '12h' | '24h';
const hourAtom = atom<HourStyle>('24h');

const lsKey = 'ts_hour_style';

export default function useHourStyle() {
  const [hourStyle, setHourStyle] = useAtom(hourAtom);

  const toggleHourStyle = () => {
    const nextStyle = hourStyle === '12h' ? '24h' : '12h'
    setHourStyle(nextStyle);
    localStorage.setItem(lsKey, nextStyle);
  };

  useEffect(() => {
    if (window) { // to fix the hydration bug caused by the date changing
      const storedStyle = localStorage.getItem(lsKey);
      if (storedStyle) {
        setHourStyle(storedStyle as HourStyle);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { hourStyle, toggleHourStyle };
}
