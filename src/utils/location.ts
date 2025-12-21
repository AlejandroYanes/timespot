export interface LocationData {
  city: string;
  country: string;
  countryCode?: string;
  state?: string;
  latitude: number;
  longitude: number;
}

export interface LocationError {
  code: number;
  message: string;
}

/**
 * Gets the current location using browser geolocation API and reverse geocoding
 * @param timeout - Timeout in milliseconds for geolocation request (default: 10000)
 * @returns Promise that resolves to LocationData or rejects with LocationError
 */
export async function getCurrentLocation(timeout: number = 10000): Promise<LocationData> {
  return new Promise<LocationData>((resolve, reject) => {
    // Check if geolocation is supported
    if (!navigator.geolocation) {
      reject({
        code: 0,
        message: 'Geolocation is not supported by this browser'
      } as LocationError);
      return;
    }

    // Get current position
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;

        try {
          // Reverse geocode the coordinates using OpenStreetMap Nominatim API
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&addressdetails=1&accept-language=en`,
            {
              headers: {
                'User-Agent': 'TimeSpot App'
              }
            }
          );

          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          }

          const data = await response.json();

          if (!data.address) {
            throw new Error('No address data found for coordinates');
          }

          const address = data.address;

          resolve({
            city: address.city ||
              address.town ||
              address.village ||
              address.municipality ||
              address.hamlet ||
              'Unknown City',
            country: address.country || 'Unknown Country',
            countryCode: address.country_code?.toUpperCase(),
            state: address.state || address.province || address.region,
            latitude,
            longitude
          });
        } catch (error) {
          reject({
            code: 4,
            message: `Failed to reverse geocode location: ${error instanceof Error ? error.message : 'Unknown error'}`
          } as LocationError);
        }
      },
      (error) => {
        let message: string;
        switch (error.code) {
          case error.PERMISSION_DENIED:
            message = 'Location access denied by user';
            break;
          case error.POSITION_UNAVAILABLE:
            message = 'Location information is unavailable';
            break;
          case error.TIMEOUT:
            message = 'Location request timed out';
            break;
          default:
            message = 'An unknown error occurred while retrieving location';
            break;
        }

        reject({
          code: error.code,
          message
        } as LocationError);
      },
      {
        enableHighAccuracy: true,
        timeout: timeout,
        maximumAge: 300000 // Cache position for 5 minutes
      }
    );
  });
}

class GeoNotSupportedError extends Error {
  constructor() {
    super('Geolocation is not supported by this browser');
  }
}

export async function getCoordinatesFromBrowser(timeout: number) {
  if (!navigator.geolocation) {
    throw new GeoNotSupportedError();
  }

  return new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude
        });
      },
      (error) => {
        let message = 'An unknown error occurred while retrieving location';
        switch (error.code) {
          case error.PERMISSION_DENIED:
            message = 'Location access denied by user';
            break;
          case error.POSITION_UNAVAILABLE:
            message = 'Location information is unavailable';
            break;
          case error.TIMEOUT:
            message = 'Location request timed out';
            break;
          default:
            message = 'An unknown error occurred while retrieving location';
            break;
        }

        reject({
          code: error.code,
          message
        } as LocationError);
      },
      {
        enableHighAccuracy: true,
        timeout: timeout,
        maximumAge: 300000 // Cache position for 5 minutes
      }
    );
  });
}

/**
 * Checks if geolocation is supported and available
 * @returns boolean indicating geolocation support
 */
export function isGeolocationSupported(): boolean {
  return 'geolocation' in navigator;
}

/**
 * Requests permission for geolocation (useful for checking permission status)
 * @returns Promise that resolves to permission state
 */
export async function requestLocationPermission(): Promise<PermissionState> {
  if ('permissions' in navigator) {
    const permission = await navigator.permissions.query({ name: 'geolocation' });
    return permission.state;
  }

  // Fallback: assume granted if permissions API is not available
  return 'granted';
}
