import { useState } from 'react';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import PlaceCard from '../components/PlaceCard';
import { usePlaces } from '../context/PlacesContext';
import { COLORS, RADIUS, SPACING } from '../constants/theme';

export default function PlacesScreen({ navigation }) {
  const { places, removePlace, toggleFavorite } = usePlaces();
  const [refreshing, setRefreshing] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  function handleOpen(placeId) {
    // Передаємо лише ідентифікатор — сам об'єкт екран знайде в контексті
    navigation.navigate('PlaceDetails', { placeId });
  }

  function handleDelete(id) {
    Alert.alert('Видалити місце?', 'Цю дію не можна скасувати.', [
      { text: 'Скасувати', style: 'cancel' },
      { text: 'Видалити', style: 'destructive', onPress: () => removePlace(id) },
    ]);
  }

  function handleRefresh() {
    setRefreshing(true);
    setRefreshKey((k) => k + 1); // перезавантажує погоду в картках
    setTimeout(() => setRefreshing(false), 500);
  }

  return (
    <FlatList
      style={styles.list}
      data={places}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <PlaceCard
          place={item}
          onPress={handleOpen}
          onDelete={handleDelete}
          onToggleFavorite={toggleFavorite}
          refreshKey={refreshKey}
        />
      )}
      ListEmptyComponent={
        <View style={styles.empty}>
          <Text style={styles.emptyTitle}>Список порожній</Text>
          <Text style={styles.emptyText}>Додайте своє перше місце.</Text>
          <Pressable
            onPress={() => navigation.navigate('AddPlace')}
            style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
          >
            <Text style={styles.buttonText}>Додати місце</Text>
          </Pressable>
        </View>
      }
      refreshing={refreshing}
      onRefresh={handleRefresh}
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
    paddingBottom: SPACING.xl,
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
  },
  button: {
    marginTop: SPACING.lg,
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.xl,
    borderRadius: RADIUS.sm,
  },
  buttonPressed: {
    backgroundColor: COLORS.primaryDark,
  },
  buttonText: {
    color: COLORS.white,
    fontWeight: '600',
  },
});