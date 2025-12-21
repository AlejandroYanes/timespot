import { useState, useEffect } from 'react';
import { useCurrentLocation } from './use-location';

export interface SunriseSunsetData {
  sunrise: string;
  sunset: string;
  solar_noon: string;
  day_length: string;
  civil_twilight_begin: string;
  civil_twilight_end: string;
  nautical_twilight_begin: string;
  nautical_twilight_end: string;
  astronomical_twilight_begin: string;
  astronomical_twilight_end: string;
}

export interface SunriseSunsetApiResponse {
  results: SunriseSunsetData;
  status: string;
}

export interface SunriseSunsetError {
  message: string;
  status?: number;
}

interface UseSunriseSunsetState {
  data: SunriseSunsetData | null;
  loading: boolean;
  error: SunriseSunsetError | null;
}

interface UseSunriseSunsetParams {
  lat: number;
  lng: number;
}

/**
 * Custom React hook for fetching sunrise and sunset data from api.sunrise-sunset.org
 * @param params - Parameters including latitude, longitude, date, and format preference
 * @param autoFetch - Whether to automatically fetch data on mount or when params change (default: true)
 * @returns Object containing sunrise/sunset data, loading state, error, and utility functions
 */
export function useSunriseSunset(params: UseSunriseSunsetParams, enabled = true) {
  const { lat, lng } = params;
  const [state, setState] = useState<UseSunriseSunsetState>({
    data: null,
    loading: false,
    error: null
  });

  const fetchData = async () => {
    setState(prev => ({
      ...prev,
      loading: true,
      error: null,
    }));

    try {
      const response = await fetch(`https://api.sunrise-sunset.org/json?lat=${lat}&lng=${lng}&formatted=0&date=today`);
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

      const apiResponse: SunriseSunsetApiResponse = await response.json();
      if (apiResponse.status !== 'OK') throw new Error(`API error: ${apiResponse.status}`);

      setState(prev => ({
        ...prev,
        data: apiResponse.results,
        loading: false,
        error: null
      }));
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to fetch sunrise/sunset data';

      setState(prev => ({
        ...prev,
        data: null,
        loading: false,
        error: {
          message: errorMessage,
          status: error instanceof Error && 'status' in error ? error.status as number : undefined
        }
      }));
    }
  };

  useEffect(() => {
    if (enabled) {
      fetchData();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled]);

  return state;
}

export function useLocalSunriseSunset() {
  const { data: locationData } = useCurrentLocation();
  const coordinates = locationData ? { lat: locationData.latitude ?? 0, lng: locationData.longitude ?? 0 } : { lat: -1, lng: -1 };
  return useSunriseSunset(coordinates, locationData !== null);
}
