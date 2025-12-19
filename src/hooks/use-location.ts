import { useState, useEffect, useCallback } from 'react';
import { getCurrentLocation, LocationData, LocationError, isGeolocationSupported, requestLocationPermission } from '../utils/location';

interface UseLocationState {
  data: LocationData | null;
  loading: boolean;
  error: LocationError | null;
  permissionState: PermissionState | null;
}

interface UseLocationReturn extends UseLocationState {
  refetch: () => Promise<void>;
  reset: () => void;
  isSupported: boolean;
}

/**
 * Custom React hook for getting user's current location
 * @param autoFetch - Whether to automatically fetch location on mount (default: true)
 * @param timeout - Timeout in milliseconds for geolocation request (default: 10000)
 * @returns Object containing location data, loading state, error, and utility functions
 */
export function useLocation(autoFetch: boolean = true, timeout: number = 10000): UseLocationReturn {
  const [state, setState] = useState<UseLocationState>({
    data: null,
    loading: false,
    error: null,
    permissionState: null
  });

  const isSupported = isGeolocationSupported();

  const reset = useCallback(() => {
    setState({
      data: null,
      loading: false,
      error: null,
      permissionState: null
    });
  }, []);

  const refetch = useCallback(async () => {
    if (!isSupported) {
      setState(prev => ({
        ...prev,
        error: {
          code: 0,
          message: 'Geolocation is not supported by this browser'
        },
        loading: false
      }));
      return;
    }

    setState(prev => ({
      ...prev,
      loading: true,
      error: null
    }));

    try {
      // Check permission first
      const permission = await requestLocationPermission();
      setState(prev => ({ ...prev, permissionState: permission }));

      if (permission === 'denied') {
        throw {
          code: 1,
          message: 'Location access denied by user'
        } as LocationError;
      }

      const locationData = await getCurrentLocation(timeout);

      setState(prev => ({
        ...prev,
        data: locationData,
        loading: false,
        error: null
      }));
    } catch (error) {
      const locationError = error as LocationError;
      setState(prev => ({
        ...prev,
        data: null,
        loading: false,
        error: locationError
      }));
    }
  }, [isSupported, timeout]);

  useEffect(() => {
    if (autoFetch && isSupported) {
      refetch();
    }
  }, [autoFetch, isSupported, refetch]);

  return {
    ...state,
    refetch,
    reset,
    isSupported
  };
}

/**
 * Hook that provides just the location data without automatic fetching
 * Useful when you want manual control over when to request location
 */
export function useLocationData() {
  return useLocation(false);
}
