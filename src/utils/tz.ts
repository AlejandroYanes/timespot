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
  'barcelona': 'Europe/Madrid',
  'milan': 'Europe/Rome',
  'naples': 'Europe/Rome',
  'lyon': 'Europe/Paris',
  'marseille': 'Europe/Paris',
  'munich': 'Europe/Berlin',
  'hamburg': 'Europe/Berlin',
  'cologne': 'Europe/Berlin',
  'frankfurt': 'Europe/Berlin',
  'geneva': 'Europe/Zurich',
  'basel': 'Europe/Zurich',
  'antwerp': 'Europe/Brussels',
  'brussels': 'Europe/Brussels',
  'rotterdam': 'Europe/Amsterdam',
  'the hague': 'Europe/Amsterdam',
  'gothenburg': 'Europe/Stockholm',
  'malmo': 'Europe/Stockholm',
  'bergen': 'Europe/Oslo',
  'aarhus': 'Europe/Copenhagen',
  'tampere': 'Europe/Helsinki',
  'krakow': 'Europe/Warsaw',
  'gdansk': 'Europe/Warsaw',
  'brno': 'Europe/Prague',
  'bratislava': 'Europe/Bratislava',
  'bucharest': 'Europe/Bucharest',
  'sofia': 'Europe/Sofia',
  'belgrade': 'Europe/Belgrade',
  'zagreb': 'Europe/Zagreb',
  'ljubljana': 'Europe/Ljubljana',
  'tallinn': 'Europe/Tallinn',
  'riga': 'Europe/Riga',
  'vilnius': 'Europe/Vilnius',
  'minsk': 'Europe/Minsk',
  'kyiv': 'Europe/Kiev',
  'reykjavik': 'Atlantic/Reykjavik',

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
  'philadelphia': 'America/New_York',
  'houston': 'America/Chicago',
  'dallas': 'America/Chicago',
  'san antonio': 'America/Chicago',
  'san diego': 'America/Los_Angeles',
  'austin': 'America/Chicago',
  'jacksonville': 'America/New_York',
  'columbus': 'America/New_York',
  'charlotte': 'America/New_York',
  'indianapolis': 'America/Indiana/Indianapolis',
  'san jose': 'America/Los_Angeles',
  'fort worth': 'America/Chicago',
  'memphis': 'America/Chicago',
  'baltimore': 'America/New_York',
  'milwaukee': 'America/Chicago',
  'albuquerque': 'America/Denver',
  'tucson': 'America/Phoenix',
  'fresno': 'America/Los_Angeles',
  'sacramento': 'America/Los_Angeles',
  'kansas city': 'America/Chicago',
  'mesa': 'America/Phoenix',
  'virginia beach': 'America/New_York',
  'oakland': 'America/Los_Angeles',
  'minneapolis': 'America/Chicago',
  'tulsa': 'America/Chicago',
  'omaha': 'America/Chicago',
  'cleveland': 'America/New_York',
  'calgary': 'America/Edmonton',
  'edmonton': 'America/Edmonton',
  'winnipeg': 'America/Winnipeg',
  'quebec city': 'America/Toronto',
  'halifax': 'America/Halifax',
  'guadalajara': 'America/Mexico_City',
  'monterrey': 'America/Monterrey',
  'tijuana': 'America/Tijuana',
  'havana': 'America/Havana',
  'panama city': 'America/Panama',
  'guatemala city': 'America/Guatemala',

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
  'osaka': 'Asia/Tokyo',
  'kyoto': 'Asia/Tokyo',
  'nagoya': 'Asia/Tokyo',
  'sapporo': 'Asia/Tokyo',
  'fukuoka': 'Asia/Tokyo',
  'guangzhou': 'Asia/Shanghai',
  'shenzhen': 'Asia/Shanghai',
  'chengdu': 'Asia/Shanghai',
  'tianjin': 'Asia/Shanghai',
  'wuhan': 'Asia/Shanghai',
  'xian': 'Asia/Shanghai',
  'nanjing': 'Asia/Shanghai',
  'hangzhou': 'Asia/Shanghai',
  'chongqing': 'Asia/Shanghai',
  'pune': 'Asia/Kolkata',
  'bangalore': 'Asia/Kolkata',
  'hyderabad': 'Asia/Kolkata',
  'ahmedabad': 'Asia/Kolkata',
  'chennai': 'Asia/Kolkata',
  'kolkata': 'Asia/Kolkata',
  'surat': 'Asia/Kolkata',
  'jaipur': 'Asia/Kolkata',
  'lucknow': 'Asia/Kolkata',
  'kanpur': 'Asia/Kolkata',
  'nagpur': 'Asia/Kolkata',
  'indore': 'Asia/Kolkata',
  'karachi': 'Asia/Karachi',
  'lahore': 'Asia/Karachi',
  'islamabad': 'Asia/Karachi',
  'dhaka': 'Asia/Dhaka',
  'colombo': 'Asia/Colombo',
  'kathmandu': 'Asia/Kathmandu',
  'almaty': 'Asia/Almaty',
  'tashkent': 'Asia/Tashkent',
  'baku': 'Asia/Baku',
  'tbilisi': 'Asia/Tbilisi',
  'yerevan': 'Asia/Yerevan',
  'kabul': 'Asia/Kabul',
  'tehran': 'Asia/Tehran',
  'baghdad': 'Asia/Baghdad',
  'kuwait city': 'Asia/Kuwait',
  'doha': 'Asia/Qatar',
  'manama': 'Asia/Bahrain',
  'muscat': 'Asia/Muscat',
  'abu dhabi': 'Asia/Dubai',
  'amman': 'Asia/Amman',
  'damascus': 'Asia/Damascus',
  'beirut': 'Asia/Beirut',
  'jerusalem': 'Asia/Jerusalem',
  'nicosia': 'Asia/Nicosia',
  'busan': 'Asia/Seoul',
  'incheon': 'Asia/Seoul',
  'daegu': 'Asia/Seoul',
  'chiang mai': 'Asia/Bangkok',
  'phuket': 'Asia/Bangkok',
  'hanoi': 'Asia/Ho_Chi_Minh',
  'da nang': 'Asia/Ho_Chi_Minh',
  'phnom penh': 'Asia/Phnom_Penh',
  'vientiane': 'Asia/Vientiane',
  'yangon': 'Asia/Yangon',
  'surabaya': 'Asia/Jakarta',
  'bandung': 'Asia/Jakarta',
  'medan': 'Asia/Jakarta',
  'makassar': 'Asia/Makassar',
  'cebu': 'Asia/Manila',
  'davao': 'Asia/Manila',
  'quezon city': 'Asia/Manila',

  // Australia & Oceania
  'sydney': 'Australia/Sydney',
  'melbourne': 'Australia/Melbourne',
  'perth': 'Australia/Perth',
  'brisbane': 'Australia/Brisbane',
  'adelaide': 'Australia/Adelaide',
  'auckland': 'Pacific/Auckland',
  'wellington': 'Pacific/Auckland',
  'canberra': 'Australia/Sydney',
  'gold coast': 'Australia/Brisbane',
  'newcastle': 'Australia/Sydney',
  'wollongong': 'Australia/Sydney',
  'geelong': 'Australia/Melbourne',
  'townsville': 'Australia/Brisbane',
  'cairns': 'Australia/Brisbane',
  'darwin': 'Australia/Darwin',
  'hobart': 'Australia/Hobart',
  'christchurch': 'Pacific/Auckland',
  'hamilton': 'Pacific/Auckland',
  'tauranga': 'Pacific/Auckland',
  'dunedin': 'Pacific/Auckland',
  'suva': 'Pacific/Fiji',
  'port moresby': 'Pacific/Port_Moresby',
  'honiara': 'Pacific/Guadalcanal',
  'port vila': 'Pacific/Efate',
  'nuku alofa': 'Pacific/Tongatapu',
  'apia': 'Pacific/Apia',

  // South America
  'buenos aires': 'America/Argentina/Buenos_Aires',
  'sao paulo': 'America/Sao_Paulo',
  'rio de janeiro': 'America/Sao_Paulo',
  'santiago': 'America/Santiago',
  'lima': 'America/Lima',
  'bogota': 'America/Bogota',
  'caracas': 'America/Caracas',
  'brasilia': 'America/Sao_Paulo',
  'belo horizonte': 'America/Sao_Paulo',
  'salvador': 'America/Bahia',
  'fortaleza': 'America/Fortaleza',
  'recife': 'America/Recife',
  'porto alegre': 'America/Sao_Paulo',
  'curitiba': 'America/Sao_Paulo',
  'manaus': 'America/Manaus',
  'goiania': 'America/Sao_Paulo',
  'cordoba': 'America/Argentina/Cordoba',
  'rosario': 'America/Argentina/Buenos_Aires',
  'mendoza': 'America/Argentina/Mendoza',
  'valparaiso': 'America/Santiago',
  'concepcion': 'America/Santiago',
  'arequipa': 'America/Lima',
  'trujillo': 'America/Lima',
  'medellin': 'America/Bogota',
  'cali': 'America/Bogota',
  'barranquilla': 'America/Bogota',
  'cartagena': 'America/Bogota',
  'maracaibo': 'America/Caracas',
  'valencia': 'America/Caracas',
  'quito': 'America/Guayaquil',
  'guayaquil': 'America/Guayaquil',
  'la paz': 'America/La_Paz',
  'santa cruz': 'America/La_Paz',
  'asuncion': 'America/Asuncion',
  'montevideo': 'America/Montevideo',
  'georgetown': 'America/Guyana',
  'paramaribo': 'America/Paramaribo',
  'cayenne': 'America/Cayenne',

  // Africa
  'cairo': 'Africa/Cairo',
  'johannesburg': 'Africa/Johannesburg',
  'lagos': 'Africa/Lagos',
  'nairobi': 'Africa/Nairobi',
  'casablanca': 'Africa/Casablanca',
  'cape town': 'Africa/Johannesburg',
  'tunis': 'Africa/Tunis',
  'algiers': 'Africa/Algiers',
  'alexandria': 'Africa/Cairo',
  'khartoum': 'Africa/Khartoum',
  'addis ababa': 'Africa/Addis_Ababa',
  'asmara': 'Africa/Asmara',
  'mogadishu': 'Africa/Mogadishu',
  'djibouti': 'Africa/Djibouti',
  'kampala': 'Africa/Kampala',
  'kigali': 'Africa/Kigali',
  'bujumbura': 'Africa/Bujumbura',
  'dar es salaam': 'Africa/Dar_es_Salaam',
  'dodoma': 'Africa/Dar_es_Salaam',
  'lusaka': 'Africa/Lusaka',
  'harare': 'Africa/Harare',
  'antananarivo': 'Indian/Antananarivo',
  'port louis': 'Indian/Mauritius',
  'windhoek': 'Africa/Windhoek',
  'gaborone': 'Africa/Gaborone',
  'maseru': 'Africa/Maseru',
  'mbabane': 'Africa/Mbabane',
  'maputo': 'Africa/Maputo',
  'luanda': 'Africa/Luanda',
  'kinshasa': 'Africa/Kinshasa',
  'lubumbashi': 'Africa/Lubumbashi',
  'brazzaville': 'Africa/Brazzaville',
  'libreville': 'Africa/Libreville',
  'malabo': 'Africa/Malabo',
  'yaounde': 'Africa/Douala',
  'douala': 'Africa/Douala',
  'ndjamena': 'Africa/Ndjamena',
  'bangui': 'Africa/Bangui',
  'abuja': 'Africa/Lagos',
  'kano': 'Africa/Lagos',
  'ibadan': 'Africa/Lagos',
  'accra': 'Africa/Accra',
  'kumasi': 'Africa/Accra',
  'cotonou': 'Africa/Porto-Novo',
  'lome': 'Africa/Lome',
  'ouagadougou': 'Africa/Ouagadougou',
  'bamako': 'Africa/Bamako',
  'niamey': 'Africa/Niamey',
  'conakry': 'Africa/Conakry',
  'freetown': 'Africa/Freetown',
  'monrovia': 'Africa/Monrovia',
  'abidjan': 'Africa/Abidjan',
  'dakar': 'Africa/Dakar',
  'nouakchott': 'Africa/Nouakchott',
  'rabat': 'Africa/Casablanca',
  'fez': 'Africa/Casablanca',
  'marrakech': 'Africa/Casablanca',
  'oran': 'Africa/Algiers',
  'constantine': 'Africa/Algiers',
  'sfax': 'Africa/Tunis',
  'tripoli': 'Africa/Tripoli',
  'benghazi': 'Africa/Tripoli',
  'durban': 'Africa/Johannesburg',
  'pretoria': 'Africa/Johannesburg',
  'bloemfontein': 'Africa/Johannesburg',
  'port elizabeth': 'Africa/Johannesburg'
};

export const CITIES = Object.keys(timezoneMap).sort();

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
