// Генерує N тестових місць для перевірки продуктивності списку
const CITIES = ['Київ', 'Львів', 'Одеса', 'Харків', 'Дніпро', 'Чернівці'];

export function makeTestPlaces(count = 60) {
  return Array.from({ length: count }, (_, i) => ({
    id: test-${i},
    title: Тестове місце ${i + 1},
    city: CITIES[i % CITIES.length],
    description: 'Автоматично згенероване місце для профілювання.',
    image: https://picsum.photos/seed/place${i}/600/400,
    isFavorite: i % 4 === 0,
  }));
}