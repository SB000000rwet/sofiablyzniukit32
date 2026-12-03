import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'places';

// Повертає масив місць або null, якщо даних ще немає чи вони пошкоджені
export async function loadPlaces() {
  try {
    const json = await AsyncStorage.getItem(STORAGE_KEY);
    if (json == null) return null;
    const parsed = JSON.parse(json);
    return Array.isArray(parsed) ? parsed : null;
  } catch (error) {
    console.warn('Не вдалося прочитати місця зі сховища:', error);
    return null;
  }
}

// Зберігає масив місць як JSON-рядок
export async function savePlaces(places) {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(places));
  } catch (error) {
    console.warn('Не вдалося зберегти місця:', error);
  }
}

// Допоміжна функція для налагодження: очистити збережені місця
export async function clearPlaces() {
  await AsyncStorage.removeItem(STORAGE_KEY);
}