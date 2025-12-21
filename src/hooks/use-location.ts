import { useEffect } from 'react';
import { getCurrentLocation, LocationData, isGeolocationSupported, requestLocationPermission } from '@/utils/location';
import { tryCatch } from '@/utils/promises';
import { atom, useAtom } from 'jotai';

/**
 * TODO:
 * Add a manual request for location when the browser is Safari.
 * Explanation: Safari often requires location requests to be triggered by user interaction. Let me check if your location request is triggered by user action
 *
 * Use this code to check the browser:
 * const isIOSSafari = /iPad|iPhone|iPod/.test(navigator.userAgent) && /Safari/.test(navigator.userAgent) && !/Chrome|CriOS|FxiOS|OPiOS/.test(navigator.userAgent);
 * const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
 *
 * Add the permission to the locationAtom to track when to request it.
 */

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
