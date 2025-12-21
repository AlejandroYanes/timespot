'use client';

import Image from "next/image";
import { MoonIcon, SunIcon } from "lucide-react";
import useCities from "@/hooks/use-cities";
import { capitalize } from "@/utils/strings";
import { getCoordinates, getCurrentTimeInCity, getUTCOffsetInHours, utcToCityTime } from "@/utils/tz";
import CitySelector from "@/components/city-selector";
import { CurrentLocation } from "@/components/location";
import Watch, { useTimeWithTZ } from "@/components/watch";
import HourStyleSelector from "@/components/hour-style-selector";
import useHourStyle from "@/hooks/use-hour-style";
import { useSunriseSunset } from "@/hooks/use-sunrise-sunset";
import CurrentSunrise from "@/components/sunrise";

export default function Home() {
  const { cities } = useCities();
  const { hourStyle } = useHourStyle();

  return (
    <main className="flex flex-col w-screen">
      <header className="px-4 md:px-8 pt-8 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Image src="/clock.svg" alt="Timespot Logo" width={32} height={32} />
          <h1 className="text-2xl font-bold">TimeSpot</h1>
        </div>
        <HourStyleSelector className="md:hidden inline-flex" />
      </header>

      <section data-el="local-clock" className="h-[25vh] md:h-[50vh] flex flex-col justify-center px-4 md:px-8 py-8">
        <Watch data-style={hourStyle} className="auto-resize-span text-[15vw] data-[style=12h]:text-[13vw] md:data-[style=12h]:text-[15vw] leading-[0.8] font-bold text-center my-auto" />

        <div className="flex justify-between">
          <span className="text-xs text-stone-400 font-semibold hidden md:inline">Current</span>
          <CurrentSunrise />
          <HourStyleSelector className="hidden md:inline-flex" />
        </div>
      </section>

      <div className="h-1 min-h-1 max-h-1 w-full bg-white" />

      <section data-el="world-clocks" className="flex flex-col pt-8 pb-8 px-4 md:px-8">
        <div className="flex flex-col justify-start items-start gap-4 md:flex-row md:justify-between md:items-end md:gap-10">
          <CurrentLocation />

          <span className="text-sm text-stone-400 font-semibold max-w-72 hidden xl:block">Life moves fast. Stay on time and enjoy every moment!</span>

          <CitySelector />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-1 py-8">
          {cities.map(city => (
            <MiniWorldClock key={city} city={capitalize(city)} tz={getUTCOffsetInHours(city)} />
          ))}
        </div>
      </section>
    </main>
  );
}

interface MiniWorldClockProps {
  city: string;
  tz: number;
}

function MiniWorldClock(props: MiniWorldClockProps) {
  const { tz, city } = props;

  const currentTime = useTimeWithTZ(tz, 'minutes');
  const { data } = useSunriseSunset(getCoordinates(city));

  const __isDayTime = () => {
    if (!data) return currentTime ? currentTime?.getHours() >= 6 && currentTime?.getHours() < 18 : null;

    const sunrise = utcToCityTime(data.sunrise, city).localTime;
    const sunset = utcToCityTime(data.sunset, city).localTime;
    const now = getCurrentTimeInCity(city).time;
    return now >= sunrise && now <= sunset;
  };
  const isDayTime = __isDayTime();

  const { hourStyle } = useHourStyle();
  const format = hourStyle === '12h' ? 'hh:mma' : 'HH:mm';

  return (
    <div data-daytime={isDayTime} className="flex flex-col rounded-xl border-3 border-white p-3 gap-10 group data-[daytime=false]:bg-stone-900 data-[daytime=false]:text-white">
      <div className="flex items-center justify-between">
        <span className="font-semibold">{city}</span>
        <span className=" text-sm text-stone-500 group-data-[daytime=false]:text-white">UTC{tz >= 0 ? ' +' : ' '}{tz}</span>
      </div>
      <div className="flex items-end justify-between">
        <Watch tz={tz} format={format} className="text-4xl font-semibold" />

        {isDayTime !== null ? (
          isDayTime
            ? (
              <div className="flex items-center gap-1">
                <SunIcon className="text-stone-500 size-4" />
                <span className="text-stone-500 text-sm">Day</span>
              </div>
            )
            : (
              <div className="flex items-center gap-1">
                <MoonIcon className="text-white size-4" />
                <span className="text-white text-sm">Night</span>
              </div>
            )
        ) : null}
      </div>
    </div>
  );
}
