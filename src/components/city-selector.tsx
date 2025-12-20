import { useMemo, useState } from "react";
import { CirclePlusIcon, SunIcon, MoonIcon } from "lucide-react";
import { CITIES, getCurrentTimeInCity } from "@/utils/tz";
import { Button } from "@/ui/button";
import { Input } from "@/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/ui/dialog";

export default function CitySelector() {
  const [search, setSearch] = useState('');

  const filteredList = useMemo(() => {
    if (!search) return CITIES;
    return CITIES.filter((city) => city.toLowerCase().startsWith(search.toLowerCase()));
  }, [search]);

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="link">
          <CirclePlusIcon className="mr-2 size-4" />
          Add Another City
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader className="sticky top-0 bg-background">
          <DialogTitle>Select City</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col pt-8 gap-4">
          <Input placeholder="Search city..." type="search" onChange={(e) => setSearch(e.target.value)} />
          <div className="flex flex-col gap-4">
            {filteredList.map((city) => {
              const currentTime = getCurrentTimeInCity(city);
              const isDay = currentTime.time.getHours() >= 6 && currentTime.time.getHours() < 18;

              return (
                <button
                  key={city}
                  className="w-full flex items-center justify-between p-3 rounded-lg border hover:bg-gray-50 transition-colors text-left"
                >
                  <div className="flex-1">
                    <div className="font-medium text-sm">{city}</div>
                    <div className="text-xs text-gray-500">{currentTime.formatted} UTC{currentTime.offset}</div>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-xs text-stone-500">
                      {isDay ? 'Day' : 'Night'}
                    </span>
                    {isDay ? (
                      <SunIcon className="size-4 text-stone-500" />
                    ) : (
                      <MoonIcon className="size-4 text-stone-500" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
