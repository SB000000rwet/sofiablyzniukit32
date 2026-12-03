import { useLayoutEffect } from 'react';
import {
  ActivityIndicator, Alert, Image, Pressable, ScrollView, StyleSheet, Text, View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { usePlaces } from '../context/PlacesContext';
import { useWeather } from '../hooks/useWeather';
import { describeWeather } from '../services/weatherApi';
import { COLORS, RADIUS, SPACING } from '../constants/theme';

export default function PlaceDetailsScreen({ route, navigation }) {
  const { placeId } = route.params;
  const { places, removePlace, toggleFavorite } = usePlaces();
  const place = places.find((p) => p.id === placeId);

  // Хук викликаємо завжди (правила хуків), навіть якщо місця немає
  const { data: weather, loading, error } = useWeather(place?.coords);

  // Заголовок і кнопка «улюблене» залежать від даних місця
  useLayoutEffect(() => {
    if (!place) return;
    navigation.setOptions({
      title: place.title,
      headerRight: () => (
        <Pressable onPress={() => toggleFavorite(place.id)} hitSlop={10}>
          <Ionicons
            name={place.isFavorite ? 'heart' : 'heart-outline'}
            size={24}
            color={COLORS.favorite}
          />
        </Pressable>
      ),
    });
  }, [navigation, place, toggleFavorite]);

  if (!place) {
    // Наприклад, місце видалили або передали неправильний id
    return (
      <View style={styles.center}>
        <Text style={styles.notFound}>Місце не знайдено</Text>
      </View>
    );
  }

  function handleDelete() {
    Alert.alert('Видалити місце?', «${place.title}» буде видалено., [
      { text: 'Скасувати', style: 'cancel' },
      {
        text: 'Видалити',
        style: 'destructive',
        onPress: () => {
          navigation.goBack(); // спочатку закриваємо екран
          removePlace(place.id);
        },
      },
    ]);
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Image source={{ uri: place.image }} style={styles.image} />

      <View style={styles.body}>
        <Text style={styles.title}>{place.title}</Text>
        <Text style={styles.city}>{place.city}</Text>

        <View style={styles.weatherBox}>
          {!place.coords ? (
            <Text style={styles.weatherMuted}>Координати невідомі — погода недоступна</Text>
          ) : loading ? (
            <ActivityIndicator color={COLORS.primary} />
          ) : error ? (
            <Text style={styles.weatherError}>{error}</Text>
          ) : weather ? (
            <>
              <Text style={styles.temperature}>{Math.round(weather.temperature)}°C</Text>
              <Text style={styles.weatherMuted}>{describeWeather(weather.code)}</Text>
            </>
          ) : null}
        </View>

        {place.description ? (
          <Text style={styles.description}>{place.description}</Text>
        ) : (
          <Text style={styles.weatherMuted}>Опис відсутній</Text>
        )}

        <Pressable
          onPress={handleDelete}
          style={({ pressed }) => [styles.deleteButton, pressed && styles.deletePressed]}
        >
          <Text style={styles.deleteText}>Видалити місце</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    paddingBottom: SPACING.xl,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notFound: {
    fontSize: 16,
    color: COLORS.textSecondary,
  },
  image: {
    width: '100%',
    height: 280,
  },
  body: {
    padding: SPACING.lg,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: COLORS.text,
  },
  city: {
    marginTop: SPACING.xs,
    fontSize: 16,
    color: COLORS.textSecondary,
  },
  weatherBox: {
    marginVertical: SPACING.lg,
    padding: SPACING.lg,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.card,
    alignItems: 'center',
  },
  temperature: {
    fontSize: 36,
    fontWeight: '700',
    color: COLORS.primary,
  },
  weatherMuted: {
    color: COLORS.textSecondary,
  },
  weatherError: {
    color: COLORS.danger,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: COLORS.text,
  },
  deleteButton: {
    marginTop: SPACING.xl,
    paddingVertical: SPACING.md,
    borderRadius: RADIUS.sm,
    borderWidth: 1,
    borderColor: COLORS.danger,
    alignItems: 'center',
  },
  deletePressed: {
    backgroundColor: '#FDECEC',
  },
  deleteText: {
    color: COLORS.danger,
    fontWeight: '600',
  },
});