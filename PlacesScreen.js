import { useCallback } from 'react';
import { ActivityIndicator, Alert, FlatList, StyleSheet, Text, View } from 'react-native';
import PlaceCard from '../components/PlaceCard';
import { usePlaces } from '../context/PlacesContext';
import { COLORS, SPACING } from '../constants/theme';

export default function PlacesScreen({ navigation }) {
  const { places, removePlace, toggleFavorite, isLoaded } = usePlaces();

  // стабільні посилання на обробники — інакше memo(PlaceCard) не спрацює
  const handlePress = useCallback(
    (id) => navigation.navigate('PlaceDetails', { placeId: id }),
    [navigation]
  );

  const handleDelete = useCallback(
    (id) => {
      Alert.alert('Видалити місце?', 'Цю дію не можна скасувати.', [
        { text: 'Скасувати', style: 'cancel' },
        { text: 'Видалити', style: 'destructive', onPress: () => removePlace(id) },
      ]);
    },
    [removePlace]
  );

  const handleToggleFavorite = useCallback(
    (id) => toggleFavorite(id),
    [toggleFavorite]
  );

  // renderItem теж стабільний, щоб FlatList не перерендерював усі рядки
  const renderItem = useCallback(
    ({ item }) => (
      <PlaceCard
        place={item}
        onPress={handlePress}
        onDelete={handleDelete}
        onToggleFavorite={handleToggleFavorite}
      />
    ),
    [handlePress, handleDelete, handleToggleFavorite]
  );

  if (!isLoaded) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  return (
    <FlatList
      style={styles.list}
      contentContainerStyle={styles.content}
      data={places}
      keyExtractor={(item) => item.id}
      renderItem={renderItem}
      initialNumToRender={6}      // приблизно один екран карток
      maxToRenderPerBatch={6}
      windowSize={7}              // 3 екрани вгору + видимий + 3 вниз
      removeClippedSubviews       // відключати невидимі view (особливо корисно на Android)
      ListEmptyComponent={
        <Text style={styles.empty}>Ще немає жодного місця. Натисніть «+», щоб додати.</Text>
      }
    />
  );
}

const styles = StyleSheet.create({
  list: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: SPACING.md, gap: SPACING.md },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  empty: { textAlign: 'center', color: COLORS.textSecondary, marginTop: SPACING.lg },
});