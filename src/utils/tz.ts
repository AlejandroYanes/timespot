import { toZonedTime, fromZonedTime, format } from 'date-fns-tz';

// Comprehensive city-to-timezone mapping
const timezoneMap: Record<string, { timezone: string; lat: number; lng: number }> = {
  // Europe
  'london': { timezone: 'Europe/London', lat: 51.5074, lng: -0.1278 },
  'paris': { timezone: 'Europe/Paris', lat: 48.8566, lng: 2.3522 },
  'berlin': { timezone: 'Europe/Berlin', lat: 52.5200, lng: 13.4050 },
  'rome': { timezone: 'Europe/Rome', lat: 41.9028, lng: 12.4964 },
  'madrid': { timezone: 'Europe/Madrid', lat: 40.4168, lng: -3.7038 },
  'moscow': { timezone: 'Europe/Moscow', lat: 55.7558, lng: 37.6176 },
  'amsterdam': { timezone: 'Europe/Amsterdam', lat: 52.3676, lng: 4.9041 },
  'vienna': { timezone: 'Europe/Vienna', lat: 48.2082, lng: 16.3738 },
  'zurich': { timezone: 'Europe/Zurich', lat: 47.3769, lng: 8.5417 },
  'stockholm': { timezone: 'Europe/Stockholm', lat: 59.3293, lng: 18.0686 },
  'oslo': { timezone: 'Europe/Oslo', lat: 59.9139, lng: 10.7522 },
  'copenhagen': { timezone: 'Europe/Copenhagen', lat: 55.6761, lng: 12.5683 },
  'helsinki': { timezone: 'Europe/Helsinki', lat: 60.1699, lng: 24.9384 },
  'warsaw': { timezone: 'Europe/Warsaw', lat: 52.2297, lng: 21.0122 },
  'prague': { timezone: 'Europe/Prague', lat: 50.0755, lng: 14.4378 },
  'budapest': { timezone: 'Europe/Budapest', lat: 47.4979, lng: 19.0402 },
  'athens': { timezone: 'Europe/Athens', lat: 37.9838, lng: 23.7275 },
  'dublin': { timezone: 'Europe/Dublin', lat: 53.3498, lng: -6.2603 },
  'lisbon': { timezone: 'Europe/Lisbon', lat: 38.7223, lng: -9.1393 },
  'barcelona': { timezone: 'Europe/Madrid', lat: 41.3851, lng: 2.1734 },
  'milan': { timezone: 'Europe/Rome', lat: 45.4642, lng: 9.1900 },
  'naples': { timezone: 'Europe/Rome', lat: 40.8518, lng: 14.2681 },
  'lyon': { timezone: 'Europe/Paris', lat: 45.7640, lng: 4.8357 },
  'marseille': { timezone: 'Europe/Paris', lat: 43.2965, lng: 5.3698 },
  'munich': { timezone: 'Europe/Berlin', lat: 48.1351, lng: 11.5820 },
  'hamburg': { timezone: 'Europe/Berlin', lat: 53.5511, lng: 9.9937 },
  'cologne': { timezone: 'Europe/Berlin', lat: 50.9375, lng: 6.9603 },
  'frankfurt': { timezone: 'Europe/Berlin', lat: 50.1109, lng: 8.6821 },
  'geneva': { timezone: 'Europe/Zurich', lat: 46.2044, lng: 6.1432 },
  'basel': { timezone: 'Europe/Zurich', lat: 47.5596, lng: 7.5886 },
  'antwerp': { timezone: 'Europe/Brussels', lat: 51.2194, lng: 4.4025 },
  'brussels': { timezone: 'Europe/Brussels', lat: 50.8503, lng: 4.3517 },
  'rotterdam': { timezone: 'Europe/Amsterdam', lat: 51.9244, lng: 4.4777 },
  'the hague': { timezone: 'Europe/Amsterdam', lat: 52.0705, lng: 4.3007 },
  'gothenburg': { timezone: 'Europe/Stockholm', lat: 57.7089, lng: 11.9746 },
  'malmo': { timezone: 'Europe/Stockholm', lat: 55.6059, lng: 13.0007 },
  'bergen': { timezone: 'Europe/Oslo', lat: 60.3913, lng: 5.3221 },
  'aarhus': { timezone: 'Europe/Copenhagen', lat: 56.1629, lng: 10.2039 },
  'tampere': { timezone: 'Europe/Helsinki', lat: 61.4978, lng: 23.7610 },
  'krakow': { timezone: 'Europe/Warsaw', lat: 50.0647, lng: 19.9450 },
  'gdansk': { timezone: 'Europe/Warsaw', lat: 54.3520, lng: 18.6466 },
  'brno': { timezone: 'Europe/Prague', lat: 49.1951, lng: 16.6068 },
  'bratislava': { timezone: 'Europe/Bratislava', lat: 48.1486, lng: 17.1077 },
  'bucharest': { timezone: 'Europe/Bucharest', lat: 44.4268, lng: 26.1025 },
  'sofia': { timezone: 'Europe/Sofia', lat: 42.6977, lng: 23.3219 },
  'belgrade': { timezone: 'Europe/Belgrade', lat: 44.7866, lng: 20.4489 },
  'zagreb': { timezone: 'Europe/Zagreb', lat: 45.8150, lng: 15.9819 },
  'ljubljana': { timezone: 'Europe/Ljubljana', lat: 46.0569, lng: 14.5058 },
  'tallinn': { timezone: 'Europe/Tallinn', lat: 59.4370, lng: 24.7536 },
  'riga': { timezone: 'Europe/Riga', lat: 56.9496, lng: 24.1052 },
  'vilnius': { timezone: 'Europe/Vilnius', lat: 54.6872, lng: 25.2797 },
  'minsk': { timezone: 'Europe/Minsk', lat: 53.9006, lng: 27.5590 },
  'kyiv': { timezone: 'Europe/Kiev', lat: 50.4501, lng: 30.5234 },
  'reykjavik': { timezone: 'Atlantic/Reykjavik', lat: 64.1466, lng: -21.9426 },

  // North America
  'new york': { timezone: 'America/New_York', lat: 40.7128, lng: -74.0060 },
  'los angeles': { timezone: 'America/Los_Angeles', lat: 34.0522, lng: -118.2437 },
  'chicago': { timezone: 'America/Chicago', lat: 41.8781, lng: -87.6298 },
  'denver': { timezone: 'America/Denver', lat: 39.7392, lng: -104.9903 },
  'miami': { timezone: 'America/New_York', lat: 25.7617, lng: -80.1918 },
  'san francisco': { timezone: 'America/Los_Angeles', lat: 37.7749, lng: -122.4194 },
  'seattle': { timezone: 'America/Los_Angeles', lat: 47.6062, lng: -122.3321 },
  'boston': { timezone: 'America/New_York', lat: 42.3601, lng: -71.0589 },
  'washington': { timezone: 'America/New_York', lat: 38.9072, lng: -77.0369 },
  'atlanta': { timezone: 'America/New_York', lat: 33.7490, lng: -84.3880 },
  'detroit': { timezone: 'America/Detroit', lat: 42.3314, lng: -83.0458 },
  'phoenix': { timezone: 'America/Phoenix', lat: 33.4484, lng: -112.0740 },
  'las vegas': { timezone: 'America/Los_Angeles', lat: 36.1699, lng: -115.1398 },
  'portland': { timezone: 'America/Los_Angeles', lat: 45.5152, lng: -122.6784 },
  'toronto': { timezone: 'America/Toronto', lat: 43.6532, lng: -79.3832 },
  'vancouver': { timezone: 'America/Vancouver', lat: 49.2827, lng: -123.1207 },
  'montreal': { timezone: 'America/Montreal', lat: 45.5017, lng: -73.5673 },
  'mexico city': { timezone: 'America/Mexico_City', lat: 19.4326, lng: -99.1332 },
  'philadelphia': { timezone: 'America/New_York', lat: 39.9526, lng: -75.1652 },
  'houston': { timezone: 'America/Chicago', lat: 29.7604, lng: -95.3698 },
  'dallas': { timezone: 'America/Chicago', lat: 32.7767, lng: -96.7970 },
  'san antonio': { timezone: 'America/Chicago', lat: 29.4241, lng: -98.4936 },
  'san diego': { timezone: 'America/Los_Angeles', lat: 32.7157, lng: -117.1611 },
  'austin': { timezone: 'America/Chicago', lat: 30.2672, lng: -97.7431 },
  'jacksonville': { timezone: 'America/New_York', lat: 30.3322, lng: -81.6557 },
  'columbus': { timezone: 'America/New_York', lat: 39.9612, lng: -82.9988 },
  'charlotte': { timezone: 'America/New_York', lat: 35.2271, lng: -80.8431 },
  'indianapolis': { timezone: 'America/Indiana/Indianapolis', lat: 39.7684, lng: -86.1581 },
  'san jose': { timezone: 'America/Los_Angeles', lat: 37.3382, lng: -121.8863 },
  'fort worth': { timezone: 'America/Chicago', lat: 32.7555, lng: -97.3308 },
  'memphis': { timezone: 'America/Chicago', lat: 35.1495, lng: -90.0490 },
  'baltimore': { timezone: 'America/New_York', lat: 39.2904, lng: -76.6122 },
  'milwaukee': { timezone: 'America/Chicago', lat: 43.0389, lng: -87.9065 },
  'albuquerque': { timezone: 'America/Denver', lat: 35.0844, lng: -106.6504 },
  'tucson': { timezone: 'America/Phoenix', lat: 32.2226, lng: -110.9747 },
  'fresno': { timezone: 'America/Los_Angeles', lat: 36.7378, lng: -119.7871 },
  'sacramento': { timezone: 'America/Los_Angeles', lat: 38.5816, lng: -121.4944 },
  'kansas city': { timezone: 'America/Chicago', lat: 39.0997, lng: -94.5786 },
  'mesa': { timezone: 'America/Phoenix', lat: 33.4152, lng: -111.8315 },
  'virginia beach': { timezone: 'America/New_York', lat: 36.8529, lng: -75.9780 },
  'oakland': { timezone: 'America/Los_Angeles', lat: 37.8044, lng: -122.2712 },
  'minneapolis': { timezone: 'America/Chicago', lat: 44.9778, lng: -93.2650 },
  'tulsa': { timezone: 'America/Chicago', lat: 36.1540, lng: -95.9928 },
  'omaha': { timezone: 'America/Chicago', lat: 41.2524, lng: -95.9980 },
  'cleveland': { timezone: 'America/New_York', lat: 41.4993, lng: -81.6944 },
  'calgary': { timezone: 'America/Edmonton', lat: 51.0447, lng: -114.0719 },
  'edmonton': { timezone: 'America/Edmonton', lat: 53.5461, lng: -113.4938 },
  'winnipeg': { timezone: 'America/Winnipeg', lat: 49.8951, lng: -97.1384 },
  'quebec city': { timezone: 'America/Toronto', lat: 46.8139, lng: -71.2080 },
  'halifax': { timezone: 'America/Halifax', lat: 44.6488, lng: -63.5752 },
  'guadalajara': { timezone: 'America/Mexico_City', lat: 20.6597, lng: -103.3496 },
  'monterrey': { timezone: 'America/Monterrey', lat: 25.6866, lng: -100.3161 },
  'tijuana': { timezone: 'America/Tijuana', lat: 32.5149, lng: -117.0382 },
  'havana': { timezone: 'America/Havana', lat: 23.1136, lng: -82.3666 },
  'panama city': { timezone: 'America/Panama', lat: 8.9824, lng: -79.5199 },
  'guatemala city': { timezone: 'America/Guatemala', lat: 14.6349, lng: -90.5069 },

  // Asia
  'tokyo': { timezone: 'Asia/Tokyo', lat: 35.6762, lng: 139.6503 },
  'beijing': { timezone: 'Asia/Shanghai', lat: 39.9042, lng: 116.4074 },
  'shanghai': { timezone: 'Asia/Shanghai', lat: 31.2304, lng: 121.4737 },
  'mumbai': { timezone: 'Asia/Kolkata', lat: 19.0760, lng: 72.8777 },
  'delhi': { timezone: 'Asia/Kolkata', lat: 28.7041, lng: 77.1025 },
  'dubai': { timezone: 'Asia/Dubai', lat: 25.2048, lng: 55.2708 },
  'singapore': { timezone: 'Asia/Singapore', lat: 1.3521, lng: 103.8198 },
  'hong kong': { timezone: 'Asia/Hong_Kong', lat: 22.3193, lng: 114.1694 },
  'seoul': { timezone: 'Asia/Seoul', lat: 37.5665, lng: 126.9780 },
  'bangkok': { timezone: 'Asia/Bangkok', lat: 13.7563, lng: 100.5018 },
  'jakarta': { timezone: 'Asia/Jakarta', lat: -6.2088, lng: 106.8456 },
  'manila': { timezone: 'Asia/Manila', lat: 14.5995, lng: 120.9842 },
  'kuala lumpur': { timezone: 'Asia/Kuala_Lumpur', lat: 3.1390, lng: 101.6869 },
  'taipei': { timezone: 'Asia/Taipei', lat: 25.0320, lng: 121.5654 },
  'ho chi minh': { timezone: 'Asia/Ho_Chi_Minh', lat: 10.8231, lng: 106.6297 },
  'istanbul': { timezone: 'Europe/Istanbul', lat: 41.0082, lng: 28.9784 },
  'riyadh': { timezone: 'Asia/Riyadh', lat: 24.7136, lng: 46.6753 },
  'tel aviv': { timezone: 'Asia/Jerusalem', lat: 32.0853, lng: 34.7818 },
  'osaka': { timezone: 'Asia/Tokyo', lat: 34.6937, lng: 135.5023 },
  'kyoto': { timezone: 'Asia/Tokyo', lat: 35.0116, lng: 135.7681 },
  'nagoya': { timezone: 'Asia/Tokyo', lat: 35.1815, lng: 136.9066 },
  'sapporo': { timezone: 'Asia/Tokyo', lat: 43.0642, lng: 141.3469 },
  'fukuoka': { timezone: 'Asia/Tokyo', lat: 33.5904, lng: 130.4017 },
  'guangzhou': { timezone: 'Asia/Shanghai', lat: 23.1291, lng: 113.2644 },
  'shenzhen': { timezone: 'Asia/Shanghai', lat: 22.5431, lng: 114.0579 },
  'chengdu': { timezone: 'Asia/Shanghai', lat: 30.5728, lng: 104.0668 },
  'tianjin': { timezone: 'Asia/Shanghai', lat: 39.3434, lng: 117.3616 },
  'wuhan': { timezone: 'Asia/Shanghai', lat: 30.5928, lng: 114.3055 },
  'xian': { timezone: 'Asia/Shanghai', lat: 34.2658, lng: 108.9540 },
  'nanjing': { timezone: 'Asia/Shanghai', lat: 32.0603, lng: 118.7969 },
  'hangzhou': { timezone: 'Asia/Shanghai', lat: 30.2741, lng: 120.1551 },
  'chongqing': { timezone: 'Asia/Shanghai', lat: 29.4316, lng: 106.9123 },
  'pune': { timezone: 'Asia/Kolkata', lat: 18.5204, lng: 73.8567 },
  'bangalore': { timezone: 'Asia/Kolkata', lat: 12.9716, lng: 77.5946 },
  'hyderabad': { timezone: 'Asia/Kolkata', lat: 17.3850, lng: 78.4867 },
  'ahmedabad': { timezone: 'Asia/Kolkata', lat: 23.0225, lng: 72.5714 },
  'chennai': { timezone: 'Asia/Kolkata', lat: 13.0827, lng: 80.2707 },
  'kolkata': { timezone: 'Asia/Kolkata', lat: 22.5726, lng: 88.3639 },
  'surat': { timezone: 'Asia/Kolkata', lat: 21.1702, lng: 72.8311 },
  'jaipur': { timezone: 'Asia/Kolkata', lat: 26.9124, lng: 75.7873 },
  'lucknow': { timezone: 'Asia/Kolkata', lat: 26.8467, lng: 80.9462 },
  'kanpur': { timezone: 'Asia/Kolkata', lat: 26.4499, lng: 80.3319 },
  'nagpur': { timezone: 'Asia/Kolkata', lat: 21.1458, lng: 79.0882 },
  'indore': { timezone: 'Asia/Kolkata', lat: 22.7196, lng: 75.8577 },
  'karachi': { timezone: 'Asia/Karachi', lat: 24.8607, lng: 67.0011 },
  'lahore': { timezone: 'Asia/Karachi', lat: 31.5204, lng: 74.3587 },
  'islamabad': { timezone: 'Asia/Karachi', lat: 33.7294, lng: 73.0931 },
  'dhaka': { timezone: 'Asia/Dhaka', lat: 23.8103, lng: 90.4125 },
  'colombo': { timezone: 'Asia/Colombo', lat: 6.9271, lng: 79.8612 },
  'kathmandu': { timezone: 'Asia/Kathmandu', lat: 27.7172, lng: 85.3240 },
  'almaty': { timezone: 'Asia/Almaty', lat: 43.2220, lng: 76.8512 },
  'tashkent': { timezone: 'Asia/Tashkent', lat: 41.2995, lng: 69.2401 },
  'baku': { timezone: 'Asia/Baku', lat: 40.4093, lng: 49.8671 },
  'tbilisi': { timezone: 'Asia/Tbilisi', lat: 41.7151, lng: 44.8271 },
  'yerevan': { timezone: 'Asia/Yerevan', lat: 40.1792, lng: 44.4991 },
  'kabul': { timezone: 'Asia/Kabul', lat: 34.5553, lng: 69.2075 },
  'tehran': { timezone: 'Asia/Tehran', lat: 35.6892, lng: 51.3890 },
  'baghdad': { timezone: 'Asia/Baghdad', lat: 33.3152, lng: 44.3661 },
  'kuwait city': { timezone: 'Asia/Kuwait', lat: 29.3759, lng: 47.9774 },
  'doha': { timezone: 'Asia/Qatar', lat: 25.2854, lng: 51.5310 },
  'manama': { timezone: 'Asia/Bahrain', lat: 26.0667, lng: 50.5577 },
  'muscat': { timezone: 'Asia/Muscat', lat: 23.5859, lng: 58.4059 },
  'abu dhabi': { timezone: 'Asia/Dubai', lat: 24.2532, lng: 54.3665 },
  'amman': { timezone: 'Asia/Amman', lat: 31.9454, lng: 35.9284 },
  'damascus': { timezone: 'Asia/Damascus', lat: 33.5138, lng: 36.2765 },
  'beirut': { timezone: 'Asia/Beirut', lat: 33.8938, lng: 35.5018 },
  'jerusalem': { timezone: 'Asia/Jerusalem', lat: 31.7683, lng: 35.2137 },
  'nicosia': { timezone: 'Asia/Nicosia', lat: 35.1856, lng: 33.3823 },
  'busan': { timezone: 'Asia/Seoul', lat: 35.1796, lng: 129.0756 },
  'incheon': { timezone: 'Asia/Seoul', lat: 37.4563, lng: 126.7052 },
  'daegu': { timezone: 'Asia/Seoul', lat: 35.8714, lng: 128.6014 },
  'chiang mai': { timezone: 'Asia/Bangkok', lat: 18.7883, lng: 98.9853 },
  'phuket': { timezone: 'Asia/Bangkok', lat: 7.8804, lng: 98.3923 },
  'hanoi': { timezone: 'Asia/Ho_Chi_Minh', lat: 21.0285, lng: 105.8542 },
  'da nang': { timezone: 'Asia/Ho_Chi_Minh', lat: 16.0544, lng: 108.2022 },
  'phnom penh': { timezone: 'Asia/Phnom_Penh', lat: 11.5564, lng: 104.9282 },
  'vientiane': { timezone: 'Asia/Vientiane', lat: 17.9757, lng: 102.6331 },
  'yangon': { timezone: 'Asia/Yangon', lat: 16.8661, lng: 96.1951 },
  'surabaya': { timezone: 'Asia/Jakarta', lat: -7.2575, lng: 112.7521 },
  'bandung': { timezone: 'Asia/Jakarta', lat: -6.9175, lng: 107.6191 },
  'medan': { timezone: 'Asia/Jakarta', lat: 3.5952, lng: 98.6722 },
  'makassar': { timezone: 'Asia/Makassar', lat: -5.1477, lng: 119.4327 },
  'cebu': { timezone: 'Asia/Manila', lat: 10.3157, lng: 123.8854 },
  'davao': { timezone: 'Asia/Manila', lat: 7.1907, lng: 125.4553 },
  'quezon city': { timezone: 'Asia/Manila', lat: 14.6760, lng: 121.0437 },

  // Oceania
  'sydney': { timezone: 'Australia/Sydney', lat: -33.8688, lng: 151.2093 },
  'melbourne': { timezone: 'Australia/Melbourne', lat: -37.8136, lng: 144.9631 },
  'perth': { timezone: 'Australia/Perth', lat: -31.9505, lng: 115.8605 },
  'brisbane': { timezone: 'Australia/Brisbane', lat: -27.4698, lng: 153.0251 },
  'adelaide': { timezone: 'Australia/Adelaide', lat: -34.9285, lng: 138.6007 },
  'auckland': { timezone: 'Pacific/Auckland', lat: -36.8485, lng: 174.7633 },
  'wellington': { timezone: 'Pacific/Auckland', lat: -41.2865, lng: 174.7762 },
  'canberra': { timezone: 'Australia/Sydney', lat: -35.2809, lng: 149.1300 },
  'gold coast': { timezone: 'Australia/Brisbane', lat: -28.0167, lng: 153.4000 },
  'newcastle': { timezone: 'Australia/Sydney', lat: -32.9283, lng: 151.7817 },
  'wollongong': { timezone: 'Australia/Sydney', lat: -34.4278, lng: 150.8931 },
  'geelong': { timezone: 'Australia/Melbourne', lat: -38.1499, lng: 144.3617 },
  'townsville': { timezone: 'Australia/Brisbane', lat: -19.2590, lng: 146.8169 },
  'cairns': { timezone: 'Australia/Brisbane', lat: -16.9186, lng: 145.7781 },
  'darwin': { timezone: 'Australia/Darwin', lat: -12.4634, lng: 130.8456 },
  'hobart': { timezone: 'Australia/Hobart', lat: -42.8821, lng: 147.3272 },
  'christchurch': { timezone: 'Pacific/Auckland', lat: -43.5321, lng: 172.6362 },
  'hamilton': { timezone: 'Pacific/Auckland', lat: -37.7870, lng: 175.2793 },
  'tauranga': { timezone: 'Pacific/Auckland', lat: -37.6878, lng: 176.1651 },
  'dunedin': { timezone: 'Pacific/Auckland', lat: -45.8788, lng: 170.5028 },
  'suva': { timezone: 'Pacific/Fiji', lat: -18.1248, lng: 178.4501 },
  'port moresby': { timezone: 'Pacific/Port_Moresby', lat: -9.4438, lng: 147.1803 },
  'honiara': { timezone: 'Pacific/Guadalcanal', lat: -9.4280, lng: 159.9729 },
  'port vila': { timezone: 'Pacific/Efate', lat: -17.7334, lng: 168.3273 },
  'nuku alofa': { timezone: 'Pacific/Tongatapu', lat: -21.1789, lng: -175.1982 },
  'apia': { timezone: 'Pacific/Apia', lat: -13.8506, lng: -171.7513 },

  // South America
  'buenos aires': { timezone: 'America/Argentina/Buenos_Aires', lat: -34.6118, lng: -58.3960 },
  'sao paulo': { timezone: 'America/Sao_Paulo', lat: -23.5558, lng: -46.6396 },
  'rio de janeiro': { timezone: 'America/Sao_Paulo', lat: -22.9068, lng: -43.1729 },
  'santiago': { timezone: 'America/Santiago', lat: -33.4489, lng: -70.6693 },
  'lima': { timezone: 'America/Lima', lat: -12.0464, lng: -77.0428 },
  'bogota': { timezone: 'America/Bogota', lat: 4.7110, lng: -74.0721 },
  'caracas': { timezone: 'America/Caracas', lat: 10.4806, lng: -66.9036 },
  'brasilia': { timezone: 'America/Sao_Paulo', lat: -15.8267, lng: -47.9218 },
  'belo horizonte': { timezone: 'America/Sao_Paulo', lat: -19.8157, lng: -43.9542 },
  'salvador': { timezone: 'America/Bahia', lat: -12.9714, lng: -38.5014 },
  'fortaleza': { timezone: 'America/Fortaleza', lat: -3.7172, lng: -38.5433 },
  'recife': { timezone: 'America/Recife', lat: -8.0476, lng: -34.8770 },
  'porto alegre': { timezone: 'America/Sao_Paulo', lat: -30.0346, lng: -51.2177 },
  'curitiba': { timezone: 'America/Sao_Paulo', lat: -25.4244, lng: -49.2654 },
  'manaus': { timezone: 'America/Manaus', lat: -3.1190, lng: -60.0217 },
  'goiania': { timezone: 'America/Sao_Paulo', lat: -16.6869, lng: -49.2648 },
  'cordoba': { timezone: 'America/Argentina/Cordoba', lat: -31.4201, lng: -64.1888 },
  'rosario': { timezone: 'America/Argentina/Buenos_Aires', lat: -32.9442, lng: -60.6505 },
  'mendoza': { timezone: 'America/Argentina/Mendoza', lat: -32.8895, lng: -68.8458 },
  'valparaiso': { timezone: 'America/Santiago', lat: -33.0472, lng: -71.6127 },
  'concepcion': { timezone: 'America/Santiago', lat: -36.8201, lng: -73.0444 },
  'arequipa': { timezone: 'America/Lima', lat: -16.4090, lng: -71.5375 },
  'trujillo': { timezone: 'America/Lima', lat: -8.1116, lng: -79.0292 },
  'medellin': { timezone: 'America/Bogota', lat: 6.2442, lng: -75.5812 },
  'cali': { timezone: 'America/Bogota', lat: 3.4516, lng: -76.5320 },
  'barranquilla': { timezone: 'America/Bogota', lat: 10.9685, lng: -74.7813 },
  'cartagena': { timezone: 'America/Bogota', lat: 10.3910, lng: -75.4794 },
  'maracaibo': { timezone: 'America/Caracas', lat: 10.6427, lng: -71.6125 },
  'valencia': { timezone: 'America/Caracas', lat: 10.1621, lng: -68.0077 },
  'quito': { timezone: 'America/Guayaquil', lat: -0.1807, lng: -78.4678 },
  'guayaquil': { timezone: 'America/Guayaquil', lat: -2.1707, lng: -79.9218 },
  'la paz': { timezone: 'America/La_Paz', lat: -16.5000, lng: -68.1500 },
  'santa cruz': { timezone: 'America/La_Paz', lat: -17.7833, lng: -63.1821 },
  'asuncion': { timezone: 'America/Asuncion', lat: -25.2637, lng: -57.5759 },
  'montevideo': { timezone: 'America/Montevideo', lat: -34.9011, lng: -56.1645 },
  'georgetown': { timezone: 'America/Guyana', lat: 6.8013, lng: -58.1551 },
  'paramaribo': { timezone: 'America/Paramaribo', lat: 5.8520, lng: -55.2038 },
  'cayenne': { timezone: 'America/Cayenne', lat: 4.9333, lng: -52.3333 },

  // Africa
  'cairo': { timezone: 'Africa/Cairo', lat: 30.0444, lng: 31.2357 },
  'johannesburg': { timezone: 'Africa/Johannesburg', lat: -26.2041, lng: 28.0473 },
  'lagos': { timezone: 'Africa/Lagos', lat: 6.5244, lng: 3.3792 },
  'nairobi': { timezone: 'Africa/Nairobi', lat: -1.2921, lng: 36.8219 },
  'casablanca': { timezone: 'Africa/Casablanca', lat: 33.5731, lng: -7.5898 },
  'cape town': { timezone: 'Africa/Johannesburg', lat: -33.9249, lng: 18.4241 },
  'tunis': { timezone: 'Africa/Tunis', lat: 36.8065, lng: 10.1815 },
  'algiers': { timezone: 'Africa/Algiers', lat: 36.7538, lng: 3.0588 },
  'alexandria': { timezone: 'Africa/Cairo', lat: 31.2001, lng: 29.9187 },
  'khartoum': { timezone: 'Africa/Khartoum', lat: 15.5007, lng: 32.5599 },
  'addis ababa': { timezone: 'Africa/Addis_Ababa', lat: 9.1450, lng: 40.4897 },
  'asmara': { timezone: 'Africa/Asmara', lat: 15.3229, lng: 38.9251 },
  'mogadishu': { timezone: 'Africa/Mogadishu', lat: 2.0469, lng: 45.3182 },
  'djibouti': { timezone: 'Africa/Djibouti', lat: 11.8251, lng: 42.5903 },
  'kampala': { timezone: 'Africa/Kampala', lat: 0.3476, lng: 32.5825 },
  'kigali': { timezone: 'Africa/Kigali', lat: -1.9706, lng: 30.1044 },
  'bujumbura': { timezone: 'Africa/Bujumbura', lat: -3.3731, lng: 29.9189 },
  'dar es salaam': { timezone: 'Africa/Dar_es_Salaam', lat: -6.7924, lng: 39.2083 },
  'dodoma': { timezone: 'Africa/Dar_es_Salaam', lat: -6.1630, lng: 35.7516 },
  'lusaka': { timezone: 'Africa/Lusaka', lat: -15.3875, lng: 28.3228 },
  'harare': { timezone: 'Africa/Harare', lat: -17.8292, lng: 31.0522 },
  'antananarivo': { timezone: 'Indian/Antananarivo', lat: -18.8792, lng: 47.5079 },
  'port louis': { timezone: 'Indian/Mauritius', lat: -20.1609, lng: 57.5012 },
  'windhoek': { timezone: 'Africa/Windhoek', lat: -22.5609, lng: 17.0658 },
  'gaborone': { timezone: 'Africa/Gaborone', lat: -24.6282, lng: 25.9231 },
  'maseru': { timezone: 'Africa/Maseru', lat: -29.3151, lng: 27.4869 },
  'mbabane': { timezone: 'Africa/Mbabane', lat: -26.3054, lng: 31.1367 },
  'maputo': { timezone: 'Africa/Maputo', lat: -25.9692, lng: 32.5732 },
  'luanda': { timezone: 'Africa/Luanda', lat: -8.8390, lng: 13.2894 },
  'kinshasa': { timezone: 'Africa/Kinshasa', lat: -4.4419, lng: 15.2663 },
  'lubumbashi': { timezone: 'Africa/Lubumbashi', lat: -11.6204, lng: 27.4794 },
  'brazzaville': { timezone: 'Africa/Brazzaville', lat: -4.2634, lng: 15.2429 },
  'libreville': { timezone: 'Africa/Libreville', lat: 0.4162, lng: 9.4673 },
  'malabo': { timezone: 'Africa/Malabo', lat: 3.7523, lng: 8.7741 },
  'yaounde': { timezone: 'Africa/Douala', lat: 3.8480, lng: 11.5021 },
  'douala': { timezone: 'Africa/Douala', lat: 4.0511, lng: 9.7679 },
  'ndjamena': { timezone: 'Africa/Ndjamena', lat: 12.1348, lng: 15.0557 },
  'bangui': { timezone: 'Africa/Bangui', lat: 4.3947, lng: 18.5582 },
  'abuja': { timezone: 'Africa/Lagos', lat: 9.0579, lng: 7.4951 },
  'kano': { timezone: 'Africa/Lagos', lat: 12.0022, lng: 8.5920 },
  'ibadan': { timezone: 'Africa/Lagos', lat: 7.3775, lng: 3.9470 },
  'accra': { timezone: 'Africa/Accra', lat: 5.6037, lng: -0.1870 },
  'kumasi': { timezone: 'Africa/Accra', lat: 6.6885, lng: -1.6244 },
  'cotonou': { timezone: 'Africa/Porto-Novo', lat: 6.4023, lng: 2.5058 },
  'lome': { timezone: 'Africa/Lome', lat: 6.1256, lng: 1.2251 },
  'ouagadougou': { timezone: 'Africa/Ouagadougou', lat: 12.3714, lng: -1.5197 },
  'bamako': { timezone: 'Africa/Bamako', lat: 12.6392, lng: -8.0029 },
  'niamey': { timezone: 'Africa/Niamey', lat: 13.5116, lng: 2.1254 },
  'conakry': { timezone: 'Africa/Conakry', lat: 9.6412, lng: -13.5784 },
  'freetown': { timezone: 'Africa/Freetown', lat: 8.4657, lng: -13.2317 },
  'monrovia': { timezone: 'Africa/Monrovia', lat: 6.2907, lng: -10.7605 },
  'abidjan': { timezone: 'Africa/Abidjan', lat: 5.3600, lng: -4.0083 },
  'dakar': { timezone: 'Africa/Dakar', lat: 14.7167, lng: -17.4677 },
  'nouakchott': { timezone: 'Africa/Nouakchott', lat: 18.0735, lng: -15.9582 },
  'rabat': { timezone: 'Africa/Casablanca', lat: 34.0209, lng: -6.8417 },
  'fez': { timezone: 'Africa/Casablanca', lat: 34.0181, lng: -5.0078 },
  'marrakech': { timezone: 'Africa/Casablanca', lat: 31.6295, lng: -7.9811 },
  'oran': { timezone: 'Africa/Algiers', lat: 35.6976, lng: -0.6337 },
  'constantine': { timezone: 'Africa/Algiers', lat: 36.3650, lng: 6.6147 },
  'sfax': { timezone: 'Africa/Tunis', lat: 34.7406, lng: 10.7603 },
  'tripoli': { timezone: 'Africa/Tripoli', lat: 32.8872, lng: 13.1913 },
  'benghazi': { timezone: 'Africa/Tripoli', lat: 32.1167, lng: 20.0685 },
  'durban': { timezone: 'Africa/Johannesburg', lat: -29.8587, lng: 31.0218 },
  'pretoria': { timezone: 'Africa/Johannesburg', lat: -25.7479, lng: 28.2293 },
  'bloemfontein': { timezone: 'Africa/Johannesburg', lat: -29.0852, lng: 26.1596 },
  'port elizabeth': { timezone: 'Africa/Johannesburg', lat: -33.9608, lng: 25.6022 }
};

export const CITIES = Object.keys(timezoneMap).sort();

export function getTimezone(city: string) {
  const timezone = timezoneMap[city.toLowerCase().trim()].timezone;
  if (!timezone) {
    throw new Error(`City '${city}' not found. Available cities: ${Object.keys(timezoneMap).join(', ')}`);
  }
  return timezone;
}

export function getCoordinates(city: string) {
  const cityData = timezoneMap[city.toLowerCase().trim()];
  if (!cityData) {
    throw new Error(`City '${city}' not found. Available cities: ${Object.keys(timezoneMap).join(', ')}`);
  }
  return { lat: cityData.lat, lng: cityData.lng };
}

/**
 * Get UTC offset for a city in format ±HH:MM
 * @param city - Name of the city
 * @param date - Date to get offset for (defaults to current date)
 * @returns UTC offset string like '+01:00' or '-05:00'
 */
export function getUTCOffset(city: string, date: Date = new Date()): string {
  const timezone = getTimezone(city);
  const zonedTime = toZonedTime(date, timezone);
  return format(zonedTime, 'xxx', { timeZone: timezone });
}

/**
 * Get UTC offset for a city as decimal hours
 * @param city - Name of the city
 * @param date - Date to get offset for (defaults to current date)
 * @returns UTC offset in hours (e.g., -5, 1.5, 9)
 */
export function getUTCOffsetInHours(city: string, date: Date = new Date()): number {
  const offsetString = getUTCOffset(city, date);
  const hours = parseInt(offsetString.slice(0, 3), 10);
  const minutes = parseInt(offsetString.slice(4, 6), 10);
  return hours + (minutes / 60) * (hours >= 0 ? 1 : -1);
}

/**
 * Get current time information for a city
 * @param city - Name of the city
 * @returns Object with formatted time, offset, and timezone info
 */
export function getCurrentTimeInCity(city: string) {
  const timezone = getTimezone(city);
  const now = new Date();
  const zonedTime = toZonedTime(now, timezone);

  return {
    time: zonedTime,
    formatted: format(zonedTime, 'HH:mm', { timeZone: timezone }),
    offset: getUTCOffset(city),
    timezone: timezone,
    city: city
  };
}

/**
 * Convert UTC time to local time in a specific city
 * @param utcDate - UTC date to convert
 * @param city - Name of the target city
 * @returns Object with local time and offset information
 */
export function utcToCityTime(utcDate: Date | string, city: string) {
  const timezone = getTimezone(city);
  const zonedTime = toZonedTime(utcDate, timezone);

  return {
    localTime: zonedTime,
    formatted: format(zonedTime, 'yyyy-MM-dd HH:mm:ss'),
    offset: format(zonedTime, 'xxx'),
    timezone: timezone,
    city: city
  };
}

/**
 * Convert city time to UTC
 * @param localDate - Local date in the city's timezone
 * @param cityName - Name of the city
 * @returns UTC date
 */
export function cityTimeToUtc(localDate: Date | string, cityName: string): Date {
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
