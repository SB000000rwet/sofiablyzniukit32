import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { Alert } from 'react-native';
import { PLACES } from '../data/places';
import { loadPlaces, savePlaces } from '../services/storage';
import { geocodeCity } from '../services/weatherApi';

const PlacesContext = createContext(null);

export function PlacesProvider({ children }) {
  const [places, setPlaces] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Завантаження під час запуску застосунку
  useEffect(() => {
    async function init() {
      const stored = await loadPlaces();
      setPlaces(stored ?? PLACES);
      setIsLoaded(true);
    }
    init();
  }, []);

  // Збереження після кожної зміни (лише після початкового завантаження)
  useEffect(() => {
    if (!isLoaded) return;
    savePlaces(places);
  }, [places, isLoaded]);

  const addPlace = useCallback(async ({ title, city, description }) => {
    let coords = null;
    try {
      coords = await geocodeCity(city);
      if (!coords) {
        Alert.alert('Місто не знайдено', 'Місце збережено, але погода для нього недоступна.');
      }
    } catch (error) {
      Alert.alert('Немає з\'єднання', 'Не вдалося визначити координати міста.');
    }

    const id = Date.now().toString();
    const newPlace = {
      id,
      title,
      city,
      description,
      image: https://picsum.photos/seed/${id}/600/400,
      isFavorite: false,
      coords,
    };
    setPlaces((prev) => [newPlace, ...prev]);
    return newPlace;
  }, []);

  const removePlace = useCallback((id) => {
    setPlaces((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const toggleFavorite = useCallback((id) => {
    setPlaces((prev) =>
      prev.map((p) => (p.id === id ? { ...p, isFavorite: !p.isFavorite } : p))
    );
  }, []);

  // useMemo: новий об'єкт value лише тоді, коли змінилися дані
  const value = useMemo(
    () => ({ places, isLoaded, addPlace, removePlace, toggleFavorite }),
    [places, isLoaded, addPlace, removePlace, toggleFavorite]
  );

  return <PlacesContext.Provider value={value}>{children}</PlacesContext.Provider>;
}

// Власний хук для доступу до контексту
export function usePlaces() {
  const context = useContext(PlacesContext);
  if (!context) {
    throw new Error('usePlaces потрібно використовувати всередині PlacesProvider');
  }
  return context;
}