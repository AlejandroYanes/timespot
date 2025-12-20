import { useMemo, useState } from "react";
import { CirclePlusIcon, SunIcon, MoonIcon, MapPinCheckInsideIcon } from "lucide-react";
import { CITIES, getCurrentTimeInCity } from "@/utils/tz";
import { Button } from "@/ui/button";
import { Input } from "@/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/ui/dialog";
import useCities from "@/hooks/use-cities";
import { capitalize } from "@/utils/strings";

export default function CitySelector() {
  const [search, setSearch] = useState('');
  const { cities: selectedCities, addCity, removeCity } = useCities();

  const handleToggleCity = (city: string) => {
    if (selectedCities.includes(city)) {
      removeCity(city);
    } else {
      addCity(city);
    }
  };

  const handleClose = (open: boolean) => {
    if (!open) {
      setSearch('');
    }
  }

  const filteredList = useMemo(() => {
    if (!search) return CITIES;
    return CITIES.filter((city) => city.startsWith(search));
  }, [search]);

  return (
    <>
      <Dialog onOpenChange={handleClose}>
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
            <ul className="flex flex-col gap-4">
              {filteredList.map((city) => {
                const currentTime = getCurrentTimeInCity(city);
                const isDay = currentTime.time.getHours() >= 6 && currentTime.time.getHours() < 18;
                const isSelected = selectedCities.includes(city);

                return (
                  <li key={city} onClick={() => handleToggleCity(city)} role="button" className="relative w-full flex flex-col items-stretch gap-2 p-3 pl-3.5 rounded-lg border border-stone-300 hover:border-stone-500 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="font-medium text-sm">{capitalize(city)}</div>
                      {isSelected ? <MapPinCheckInsideIcon strokeWidth={2} className="size-4 text-stone-800" /> : null}
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="text-xs text-gray-500">{currentTime.formatted} UTC{currentTime.offset}</div>
                      <div className="flex items-center gap-1">
                        <span className="text-xs text-stone-500">
                          {isDay ? 'Day' : 'Night'}
                        </span>
                        {isDay ? (
                          <SunIcon className="size-3 text-stone-500" />
                        ) : (
                          <MoonIcon className="size-3 text-stone-500" />
                        )}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </DialogContent>
      </Dialog >
    </>
  );
}
