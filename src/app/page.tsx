'use client';

import { MoonIcon, SunIcon } from "lucide-react";
import CitySelector from "@/components/city-selector";
import { SimpleLocationDisplay } from "@/components/location";
import Watch, { useTimeWithTZ } from "@/components/watch";
import useCities from "@/hooks/use-cities";
import { capitalize } from "@/utils/strings";
import { getUTCOffsetInHours } from "@/utils/tz";

export default function Home() {
  const { cities } = useCities();
  return (
    <main className="flex w-screen h-screen flex-col">
      <section data-el="local-clock" className="h-2/3 xl:h-1/2 flex flex-col p-8">

        <div className="fle-1 flex flex-col my-auto">
          <Watch className="auto-resize-span leading-[0.8] font-bold text-center" />
        </div>
      </section>

      <div className="h-1 min-h-1 max-h-1 w-full bg-white" />

      <section data-el="world-clocks" className="flex flex-col pt-8 p-8">
        <div className="flex flex-col justify-start items-stretch md:flex-row md:justify-between md:items-end gap-10">
          <SimpleLocationDisplay />

          <span className="text-sm text-stone-400 font-semibold max-w-72 hidden xl:block">Life moves fast. Stay on time and enjoy every moment!</span>

          <CitySelector />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-1 py-8">
          {/*<MiniWorldClock city="Los Angeles" tz={-8} />
          <MiniWorldClock city="New York" tz={-5} />
          <MiniWorldClock city="London" tz={0} />
          <MiniWorldClock city="Paris" tz={1} />*/}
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
  const currentTime = useTimeWithTZ(tz);
  const isDayTime = currentTime ? currentTime?.getHours() >= 6 && currentTime?.getHours() < 18 : null;

  return (
    <div data-daytime={isDayTime} className="flex flex-col rounded-xl border-3 border-white p-3 gap-10 group data-[daytime=false]:bg-stone-900 data-[daytime=false]:text-white">
      <div className="flex items-center justify-between">
        <span className="font-semibold">{city}</span>
        <span className=" text-sm text-stone-500 group-data-[daytime=false]:text-white">UTC{tz >= 0 ? '+' : ''}{tz}</span>
      </div>
      <div className="flex items-end justify-between">
        <Watch tz={tz} format="HH:mm" className="text-4xl font-semibold" />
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
