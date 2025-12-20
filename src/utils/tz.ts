import { toZonedTime, fromZonedTime, format } from 'date-fns-tz';

// Comprehensive city-to-timezone mapping
const timezoneMap: Record<string, string> = {
  // Europe
  'london': 'Europe/London',
  'paris': 'Europe/Paris',
  'berlin': 'Europe/Berlin',
  'rome': 'Europe/Rome',
  'madrid': 'Europe/Madrid',
  'moscow': 'Europe/Moscow',
  'amsterdam': 'Europe/Amsterdam',
  'vienna': 'Europe/Vienna',
  'zurich': 'Europe/Zurich',
  'stockholm': 'Europe/Stockholm',
  'oslo': 'Europe/Oslo',
  'copenhagen': 'Europe/Copenhagen',
  'helsinki': 'Europe/Helsinki',
  'warsaw': 'Europe/Warsaw',
  'prague': 'Europe/Prague',
  'budapest': 'Europe/Budapest',
  'athens': 'Europe/Athens',
  'dublin': 'Europe/Dublin',
  'lisbon': 'Europe/Lisbon',

  // North America
  'new york': 'America/New_York',
  'los angeles': 'America/Los_Angeles',
  'chicago': 'America/Chicago',
  'denver': 'America/Denver',
  'miami': 'America/New_York',
  'san francisco': 'America/Los_Angeles',
  'seattle': 'America/Los_Angeles',
  'boston': 'America/New_York',
  'washington': 'America/New_York',
  'atlanta': 'America/New_York',
  'detroit': 'America/Detroit',
  'phoenix': 'America/Phoenix',
  'las vegas': 'America/Los_Angeles',
  'portland': 'America/Los_Angeles',
  'toronto': 'America/Toronto',
  'vancouver': 'America/Vancouver',
  'montreal': 'America/Toronto',
  'mexico city': 'America/Mexico_City',

  // Asia
  'tokyo': 'Asia/Tokyo',
  'beijing': 'Asia/Shanghai',
  'shanghai': 'Asia/Shanghai',
  'mumbai': 'Asia/Kolkata',
  'delhi': 'Asia/Kolkata',
  'dubai': 'Asia/Dubai',
  'singapore': 'Asia/Singapore',
  'hong kong': 'Asia/Hong_Kong',
  'seoul': 'Asia/Seoul',
  'bangkok': 'Asia/Bangkok',
  'jakarta': 'Asia/Jakarta',
  'manila': 'Asia/Manila',
  'kuala lumpur': 'Asia/Kuala_Lumpur',
  'taipei': 'Asia/Taipei',
  'ho chi minh': 'Asia/Ho_Chi_Minh',
  'istanbul': 'Europe/Istanbul',
  'riyadh': 'Asia/Riyadh',
  'tel aviv': 'Asia/Jerusalem',

  // Australia & Oceania
  'sydney': 'Australia/Sydney',
  'melbourne': 'Australia/Melbourne',
  'perth': 'Australia/Perth',
  'brisbane': 'Australia/Brisbane',
  'adelaide': 'Australia/Adelaide',
  'auckland': 'Pacific/Auckland',
  'wellington': 'Pacific/Auckland',

  // South America
  'buenos aires': 'America/Argentina/Buenos_Aires',
  'sao paulo': 'America/Sao_Paulo',
  'rio de janeiro': 'America/Sao_Paulo',
  'santiago': 'America/Santiago',
  'lima': 'America/Lima',
  'bogota': 'America/Bogota',
  'caracas': 'America/Caracas',

  // Africa
  'cairo': 'Africa/Cairo',
  'johannesburg': 'Africa/Johannesburg',
  'lagos': 'Africa/Lagos',
  'nairobi': 'Africa/Nairobi',
  'casablanca': 'Africa/Casablanca',
  'cape town': 'Africa/Johannesburg',
  'tunis': 'Africa/Tunis',
  'algiers': 'Africa/Algiers'
};

export const CITIES = Object.keys(timezoneMap)
  .map(city => (
    city.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
  ))
  .sort();

/**
 * Get the IANA timezone identifier for a city
 * @param cityName - Name of the city (case-insensitive)
 * @returns IANA timezone identifier
 * @throws Error if city is not found
 */
export function getTimezone(cityName: string): string {
  const timezone = timezoneMap[cityName.toLowerCase().trim()];
  if (!timezone) {
    throw new Error(`City '${cityName}' not found. Available cities: ${Object.keys(timezoneMap).join(', ')}`);
  }
  return timezone;
}

/**
 * Get UTC offset for a city in format ±HH:MM
 * @param cityName - Name of the city
 * @param date - Date to get offset for (defaults to current date)
 * @returns UTC offset string like '+01:00' or '-05:00'
 */
export function getUTCOffset(cityName: string, date: Date = new Date()): string {
  const timezone = getTimezone(cityName);
  const zonedTime = toZonedTime(date, timezone);
  return format(zonedTime, 'xxx', { timeZone: timezone });
}

/**
 * Get UTC offset for a city as decimal hours
 * @param cityName - Name of the city
 * @param date - Date to get offset for (defaults to current date)
 * @returns UTC offset in hours (e.g., -5, 1.5, 9)
 */
export function getUTCOffsetInHours(cityName: string, date: Date = new Date()): number {
  const offsetString = getUTCOffset(cityName, date);
  const hours = parseInt(offsetString.slice(0, 3), 10);
  const minutes = parseInt(offsetString.slice(4, 6), 10);
  return hours + (minutes / 60) * (hours >= 0 ? 1 : -1);
}

/**
 * Get current time information for a city
 * @param cityName - Name of the city
 * @returns Object with formatted time, offset, and timezone info
 */
export function getCurrentTimeInCity(cityName: string) {
  const timezone = getTimezone(cityName);
  const now = new Date();
  const zonedTime = toZonedTime(now, timezone);

  return {
    time: zonedTime,
    formatted: format(zonedTime, 'HH:mm', { timeZone: timezone }),
    offset: getUTCOffset(cityName),
    timezone: timezone,
    city: cityName
  };
}

/**
 * Convert UTC time to local time in a specific city
 * @param utcDate - UTC date to convert
 * @param cityName - Name of the target city
 * @returns Object with local time and offset information
 */
export function utcToCityTime(utcDate: Date, cityName: string) {
  const timezone = getTimezone(cityName);
  const zonedTime = toZonedTime(utcDate, timezone);

  return {
    localTime: zonedTime,
    formatted: format(zonedTime, 'yyyy-MM-dd HH:mm:ss xxx', { timeZone: timezone }),
    offset: format(zonedTime, 'xxx', { timeZone: timezone }),
    timezone: timezone,
    city: cityName
  };
}

/**
 * Convert city time to UTC
 * @param localDate - Local date in the city's timezone
 * @param cityName - Name of the city
 * @returns UTC date
 */
export function cityTimeToUtc(localDate: Date, cityName: string): Date {
  const timezone = getTimezone(cityName);
  return fromZonedTime(localDate, timezone);
}

/**
 * Get UTC offsets for multiple cities
 * @param cities - Array of city names
 * @param date - Date to get offsets for (defaults to current date)
 * @returns Record of city names to offset information
 */
export function getOffsetsForMultipleCities(
  cities: string[],
  date: Date = new Date()
): Record<string, { offset: string; offsetHours: number; timezone: string } | { error: string }> {
  const results: Record<string, { offset: string; offsetHours: number; timezone: string } | { error: string }> = {};

  cities.forEach(city => {
    try {
      const timezone = getTimezone(city);
      const offset = getUTCOffset(city, date);
      const offsetHours = getUTCOffsetInHours(city, date);

      results[city] = {
        offset,
        offsetHours,
        timezone
      };
    } catch (error) {
      results[city] = {
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  });

  return results;
}

/**
 * Check if a city name is supported
 * @param cityName - Name of the city to check
 * @returns true if city is supported, false otherwise
 */
export function isCitySupported(cityName: string): boolean {
  return cityName.toLowerCase().trim() in timezoneMap;
}

/**
 * Get list of all supported cities
 * @returns Array of supported city names
 */
export function getSupportedCities(): string[] {
  return Object.keys(timezoneMap);
}

/**
 * Search for cities by partial name
 * @param query - Partial city name to search for
 * @param limit - Maximum number of results (defaults to 10)
 * @returns Array of matching city names
 */
export function searchCities(query: string, limit: number = 10): string[] {
  const normalizedQuery = query.toLowerCase().trim();
  return Object.keys(timezoneMap)
    .filter(city => city.includes(normalizedQuery))
    .slice(0, limit);
}

/**
 * Compare times across multiple cities
 * @param cities - Array of city names
 * @param referenceTime - Reference time (defaults to current time)
 * @returns Array of time information for each city
 */
export function compareTimesAcrossCities(
  cities: string[],
  referenceTime: Date = new Date()
): Array<{
  city: string;
  localTime: string;
  offset: string;
  timezone: string;
  error?: string;
}> {
  return cities.map(city => {
    try {
      const timezone = getTimezone(city);
      const zonedTime = toZonedTime(referenceTime, timezone);

      return {
        city,
        localTime: format(zonedTime, 'yyyy-MM-dd HH:mm:ss', { timeZone: timezone }),
        offset: format(zonedTime, 'xxx', { timeZone: timezone }),
        timezone
      };
    } catch (error) {
      return {
        city,
        localTime: '',
        offset: '',
        timezone: '',
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  });
}
