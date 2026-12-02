import { Image, StyleSheet, Text, View } from 'react-native';

export default function PlaceCard({ place }) {
  const { title, city, description, image, isFavorite } = place;

  return (
    <View style={styles.card}>
      {/* Зображення з мережі: обов'язково задаємо розміри */}
      <Image source={{ uri: image }} style={styles.image} />

      <View style={styles.body}>
        <View style={styles.titleRow}>
          <Text style={styles.title} numberOfLines={1}>
            {title}
          </Text>
          {/* Поки що статичний індикатор улюбленого місця */}
          <Text style={[styles.heart, isFavorite && styles.heartActive]}>
            {isFavorite ? '♥' : '♡'}
          </Text>
        </View>

        <Text style={styles.city}>{city}</Text>

        <Text style={styles.description} numberOfLines={2}>
          {description}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    overflow: 'hidden', // щоб зображення не виходило за заокруглені кути
    marginBottom: 16,

    // Тінь для iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    // Тінь для Android
    elevation: 3,
  },
  image: {
    width: '100%',
    aspectRatio: 16 / 9, // висота обчислюється з ширини
    backgroundColor: '#e2e8f0', // фон, поки зображення завантажується
  },
  body: {
    padding: 12,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    flex: 1,         // заголовок займає весь вільний простір, серце — праворуч
    fontSize: 18,
    fontWeight: '700',
    color: '#0f172a',
    marginRight: 8,
  },
  heart: {
    fontSize: 22,
    color: '#94a3b8',
  },
  heartActive: {
    color: '#ef4444',
  },
  city: {
    marginTop: 2,
    fontSize: 14,
    color: '#2563eb',
    fontWeight: '500',
  },
  description: {
    marginTop: 6,
    fontSize: 14,
    lineHeight: 20,
    color: '#475569',
  },
});