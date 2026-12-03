import { FlatList, StyleSheet, Text, View } from 'react-native';
import PlaceCard from '../components/PlaceCard';
import { usePlaces } from '../context/PlacesContext';
import { COLORS, SPACING } from '../constants/theme';

export default function FavoritesScreen({ navigation }) {
  const { places, removePlace, toggleFavorite } = usePlaces();
  // Похідні дані обчислюємо під час рендеру, окремий стан не потрібен
  const favorites = places.filter((p) => p.isFavorite);

  return (
    <FlatList
      style={styles.list}
      data={favorites}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <PlaceCard
          place={item}
          onPress={(placeId) => navigation.navigate('PlaceDetails', { placeId })}
          onDelete={removePlace}
          onToggleFavorite={toggleFavorite}
        />
      )}
      ListEmptyComponent={
        <View style={styles.empty}>
          <Text style={styles.emptyTitle}>Поки що порожньо</Text>
          <Text style={styles.emptyText}>
            Натисніть ♡ на картці місця, щоб додати його до улюблених.
          </Text>
        </View>
      }
      contentContainerStyle={styles.content}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    paddingTop: SPACING.lg,
    flexGrow: 1,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.xl,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
  },
  emptyText: {
    marginTop: SPACING.sm,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
});