import { useEffect, useState } from 'react';
import { getCurrentWeather } from '../services/weatherApi';

// coords — { latitude, longitude } або null/undefined
// refreshKey — будь-яке значення; його зміна змушує завантажити погоду повторно
export function useWeather(coords, refreshKey = 0) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Беремо примітиви, щоб ефект не перезапускався через новий об'єкт coords
  const latitude = coords?.latitude;
  const longitude = coords?.longitude;

  useEffect(() => {
    // Немає координат — нема що завантажувати
    if (latitude == null || longitude == null) {
      setData(null);
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    setLoading(true);
    setError(null);

    getCurrentWeather(latitude, longitude, controller.signal)
      .then((weather) => setData(weather))
      .catch((err) => {
        if (err.name === 'AbortError') return; // запит скасовано — не помилка
        setError('Не вдалося отримати погоду');
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    // Очищення: скасовуємо запит при зміні координат або розмонтуванні картки
    return () => controller.abort();
  }, [latitude, longitude, refreshKey]);

  return { data, loading, error };
}