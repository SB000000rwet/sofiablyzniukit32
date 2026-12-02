import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { COLORS, RADIUS, SPACING } from '../constants/theme';

export default function PlaceCard({ place, onDelete, onToggleFavorite }) {
  return (
    <View style={[styles.card, place.isFavorite && styles.cardFavorite]}>
      <Image source={{ uri: place.image }} style={styles.image} />

      <View style={styles.body}>
        <View style={styles.titleRow}>
          <View style={styles.titleBox}>
            <Text style={styles.title} numberOfLines={1}>
              {place.title}
            </Text>
            <Text style={styles.city}>{place.city}</Text>
          </View>

          {/* Кнопка-сердечко: вигляд залежить від isFavorite */}
          <Pressable
            onPress={() => onToggleFavorite(place.id)}
            hitSlop={10}
            style={({ pressed }) => [styles.heartButton, pressed && styles.heartPressed]}
            accessibilityRole="button"
            accessibilityLabel={
              place.isFavorite ? 'Прибрати з улюблених' : 'Додати до улюблених'
            }
          >
            <Text style={[styles.heart, place.isFavorite && styles.heartActive]}>
              {place.isFavorite ? '♥' : '♡'}
            </Text>
          </Pressable>
        </View>

        {place.description ? (
          <Text style={styles.description}>{place.description}</Text>
        ) : null}

        <Pressable
          onPress={() => onDelete(place.id)}
          style={({ pressed }) => [styles.deleteButton, pressed && styles.deletePressed]}
        >
          {({ pressed }) => (
            <Text style={[styles.deleteText, pressed && styles.deleteTextPressed]}>
              Видалити
            </Text>
          )}
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    marginHorizontal: SPACING.lg,
    marginBottom: SPACING.lg,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'transparent',
    // Тінь для iOS
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    // Тінь для Android
    elevation: 3,
  },
  cardFavorite: {
    borderColor: COLORS.favorite,
  },
  image: {
    width: '100%',
    height: 180,
  },
  body: {
    padding: SPACING.lg,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  titleBox: {
    flex: 1, // займає весь простір, крім сердечка
    marginRight: SPACING.sm,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
  },
  city: {
    marginTop: 2,
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  heartButton: {
    padding: SPACING.xs,
    borderRadius: RADIUS.lg,
  },
  heartPressed: {
    transform: [{ scale: 0.85 }],
  },
  heart: {
    fontSize: 28,
    color: COLORS.textSecondary,
  },
  heartActive: {
    color: COLORS.favorite,
  },
  description: {
    marginTop: SPACING.sm,
    fontSize: 15,
    lineHeight: 21,
    color: COLORS.text,
  },
  deleteButton: {
    alignSelf: 'flex-start',
    marginTop: SPACING.md,
    paddingVertical: SPACING.xs,
    paddingHorizontal: SPACING.md,
    borderRadius: RADIUS.sm,
    borderWidth: 1,
    borderColor: COLORS.danger,
  },
  deletePressed: {
    backgroundColor: COLORS.danger,
  },
  deleteText: {
    color: COLORS.danger,
    fontWeight: '600',
  },
  deleteTextPressed: {
    color: COLORS.white,
  },
});