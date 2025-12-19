'use client';

import { SimpleLocationDisplay } from "@/components/location";
import Watch from "@/components/watch";

export default function Home() {
  return (
    <main className="flex w-screen h-screen flex-col">
      <section data-el="local-clock" className="h-2/3 xl:h-1/2 flex flex-col p-8">

        <div className="fle-1 flex flex-col my-auto">
          <Watch className="auto-resize-span leading-[0.8] font-bold text-center text-sky-950 dark:text-white" />
        </div>
      </section>

      <div className="max-h-0.5 w-full border-t border-b border-white" />

      <section data-el="world-clocks" className="flex flex-col pt-8 p-8">
        <div className="flex justify-between items-end">
          <SimpleLocationDisplay className="text-4xl text-center font-bold" />
          <button className="font-semibold">Add Another City</button>
        </div>
        <div className="grid grid-cols-3 gap-4 p-8"></div>
      </section>
    </main>
  );
}
