const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';

// Місто → { latitude, longitude } або null, якщо місто не знайдено
export async function geocodeCity(city) {
  const params = new URLSearchParams({
    name: city,
    count: '1',
    language: 'uk',
  });

  const response = await fetch(${GEOCODING_URL}?${params});
  if (!response.ok) {
    throw new Error(Помилка геокодування: HTTP ${response.status});
  }

  const json = await response.json();
  const first = json.results?.[0]; // results відсутнє, якщо нічого не знайдено
  if (!first) return null;

  return { latitude: first.latitude, longitude: first.longitude };
}

// Поточна погода за координатами. signal — для скасування запиту
export async function getCurrentWeather(latitude, longitude, signal) {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current: 'temperature_2m,weather_code',
  });

  const response = await fetch(${FORECAST_URL}?${params}, { signal });
  if (!response.ok) {
    throw new Error(Помилка прогнозу: HTTP ${response.status});
  }

  const json = await response.json();
  return {
    temperature: json.current.temperature_2m,
    code: json.current.weather_code,
  };
}

// Короткий текстовий опис коду погоди (коди WMO)
export function describeWeather(code) {
  if (code === 0) return 'Ясно';
  if (code <= 3) return 'Хмарно';
  if (code === 45 || code === 48) return 'Туман';
  if (code >= 51 && code <= 67) return 'Дощ';
  if (code >= 71 && code <= 77) return 'Сніг';
  if (code >= 80 && code <= 82) return 'Злива';
  if (code >= 95) return 'Гроза';
  return 'Невідомо';
}