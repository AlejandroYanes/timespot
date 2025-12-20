'use client';

import { MoonIcon, SunIcon } from "lucide-react";
import CitySelector from "@/components/city-selector";
import { SimpleLocationDisplay } from "@/components/location";
import Watch, { useTimeWithTZ } from "@/components/watch";
import useCities from "@/hooks/use-cities";
import { capitalize } from "@/utils/strings";
import { getUTCOffsetInHours } from "@/utils/tz";
import Image from "next/image";
import { Tabs, TabsList, TabsTrigger } from "@/ui/tabs";

export default function Home() {
  const { cities } = useCities();
  return (
    <main className="flex flex-col w-screen">
      <header className="px-8 pt-8 flex items-center gap-2">
        <Image src="/clock.svg" alt="Timespot Logo" width={32} height={32} />
        <h1 className="text-2xl font-bold">TimeSpot</h1>
      </header>
      <section data-el="local-clock" className="h-[50vh] flex flex-col justify-center p-8">
        <Watch className="auto-resize-span leading-[0.8] font-bold text-center my-auto" />

        <div className="flex justify-end">
          <Tabs defaultValue="12">
            <TabsList>
              <TabsTrigger value="12">12h</TabsTrigger>
              <TabsTrigger value="24">24h</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </section>

      <div className="h-1 min-h-1 max-h-1 w-full bg-white" />

      <section data-el="world-clocks" className="flex flex-col pt-8 p-8">
        <div className="flex flex-col justify-start items-start gap-4 md:flex-row md:justify-between md:items-end md:gap-10">
          <SimpleLocationDisplay />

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
  const currentTime = useTimeWithTZ(tz);
  const isDayTime = currentTime ? currentTime?.getHours() >= 6 && currentTime?.getHours() < 18 : null;

  return (
    <div data-daytime={isDayTime} className="flex flex-col rounded-xl border-3 border-white p-3 gap-10 group data-[daytime=false]:bg-stone-900 data-[daytime=false]:text-white">
      <div className="flex items-center justify-between">
        <span className="font-semibold">{city}</span>
        <span className=" text-sm text-stone-500 group-data-[daytime=false]:text-white">UTC{tz >= 0 ? ' +' : ' '}{tz}</span>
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
