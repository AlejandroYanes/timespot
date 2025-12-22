import { useEffect } from 'react';
import { getCurrentLocation, LocationData, isGeolocationSupported, requestLocationPermission } from '@/utils/location';
import { tryCatch } from '@/utils/promises';
import { atom, useAtom } from 'jotai';

interface LocationState {
  data: LocationData | null;
  loading: boolean;
  error: string | null;
  permission: PermissionState | 'unknown';
}

const locationAtom = atom<LocationState>({ data: null, loading: true, error: null, permission: 'unknown' });

export function useCurrentLocation() {
  const [state, setState] = useAtom(locationAtom)

  const initialise = async () => {
    const isSupported = isGeolocationSupported();
    console.log('isSupported', isSupported);
    if (!isSupported) {
      setState(prev => ({ ...prev, loading: false, permission: 'denied' }));
      return;
    }

    // Check permission first
    const permission = await requestLocationPermission();
    if (permission !== 'granted') {
      setState(prev => ({ ...prev, loading: false, permission }));
      return;
    }

    setState(prev => ({ ...prev, permission }));

    const { data: locationData, error: locationError } = await tryCatch(getCurrentLocation());
    if (locationError) {
      setState(prev => ({ ...prev, data: null, loading: false, error: locationError.message }));
      return;
    }

    setState(prev => ({ ...prev, data: locationData, loading: false }));
  }

  useEffect(() => {
    initialise();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { ...state, refetch: initialise };
}
