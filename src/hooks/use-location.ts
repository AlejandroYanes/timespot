import { useEffect } from 'react';
import { getCurrentLocation, LocationData, isGeolocationSupported, requestLocationPermission } from '@/utils/location';
import { tryCatch } from '@/utils/promises';
import { atom, useAtom } from 'jotai';

interface LocationState {
  data: LocationData | null;
  loading: boolean;
}

const locationAtom = atom<LocationState>({ data: null, loading: true });

export function useCurrentLocation() {
  const [state, setState] = useAtom(locationAtom);

  const fetch = async () => {
    const isSupported = isGeolocationSupported();
    if (!isSupported) {
      setState(prev => ({ ...prev, loading: false }));
      return;
    }

    // Check permission first
    const permission = await requestLocationPermission();
    if (permission === 'denied') {
      setState(prev => ({ ...prev, loading: false }));
      return;
    }

    const { data: locationData, error: locationError } = await tryCatch(getCurrentLocation());
    if (locationError) {
      setState({ data: null, loading: false });
      return;
    }

    setState({ data: locationData, loading: false });
  };

  useEffect(() => {
    fetch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return state;
}
