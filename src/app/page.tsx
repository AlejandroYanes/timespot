'use client';

import { SimpleLocationDisplay } from "@/components/location";
import Watch from "@/components/watch";
import { CirclePlusIcon } from "lucide-react";

export default function Home() {
  return (
    <main className="flex w-screen h-screen flex-col">
      <section data-el="local-clock" className="h-2/3 xl:h-1/2 flex flex-col p-8">

        <div className="fle-1 flex flex-col my-auto">
          <Watch className="auto-resize-span leading-[0.8] font-bold text-center" />
        </div>
      </section>

      <div className="max-h-0.5 w-full border-t border-b border-white" />

      <section data-el="world-clocks" className="flex flex-col pt-8 p-8">
        <div className="flex justify-between items-end gap-10">
          <SimpleLocationDisplay />
          <span className="text-sm text-stone-400 font-semibold max-w-72">Life moves fast. Stay on time and enjoy every moment!</span>
          <button className="font-semibold flex flex-row items-center hover:underline hover:cursor-pointer">
            <CirclePlusIcon className="mr-2 size-4" />
            Add Another City
          </button>
        </div>
        <div className="grid grid-cols-4 gap-1 py-8">
          <MiniWorldClock city="Los Angeles" tz="-8" />
          <MiniWorldClock city="New York" tz="+2" />
          <MiniWorldClock city="London" tz="+5" />
          <MiniWorldClock city="Paris" tz="+0" />
        </div>
      </section>
    </main>
  );
}

interface MiniWorldClockProps {
  city: string;
  tz: string;
}

function MiniWorldClock(props: MiniWorldClockProps) {
  return (
    <div className="flex flex-col rounded-md border-3 border-white p-3 gap-10">
      <div className="flex items-center justify-between">
        <span className="font-semibold">{props.city}</span>
        <span className=" text-sm text-stone-500">UTC{props.tz}</span>
      </div>
      <Watch format="HH:mm" className="text-4xl font-semibold" />
    </div>
  );
}
