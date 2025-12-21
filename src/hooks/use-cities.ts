import { useEffect } from "react";
import { atom, useAtom } from "jotai";

const citiesAtom = atom<string[]>([]);

const lsKey = 'ts_cities';

export default function useCities() {
  const [cities, setCities] = useAtom(citiesAtom);

  const addCity = (city: string) => {
    if (cities.includes(city)) return;

    const updatedCities = [...cities, city];
    setCities(updatedCities);
    localStorage.setItem(lsKey, JSON.stringify(updatedCities));
  };

  const removeCity = (cityToRemove: string) => {
    if (!cities.includes(cityToRemove)) return;

    const updatedCities = cities.filter(city => city !== cityToRemove);
    setCities(updatedCities);
    localStorage.setItem(lsKey, JSON.stringify(updatedCities));
  };

  const removeAll = () => {
    setCities([]);
    localStorage.removeItem(lsKey);
  }

  useEffect(() => {
    if (window) { // to fix the hydration bug caused by the date changing
      const storedCities = localStorage.getItem(lsKey);
      if (storedCities) {
        setCities(JSON.parse(storedCities));
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    cities,
    addCity,
    removeCity,
    removeAll,
  };
}
