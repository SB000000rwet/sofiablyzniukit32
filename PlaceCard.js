import { ActivityIndicator, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { COLORS, RADIUS, SPACING } from '../constants/theme';
import { useWeather } from '../hooks/useWeather';
import { describeWeather } from '../services/weatherApi';

export default function PlaceCard({ place, onDelete, onToggleFavorite, refreshKey }) {
  const { data: weather, loading, error } = useWeather(place.coords, refreshKey);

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

          {/* Блок погоди: завантаження / помилка / дані */}
          <View style={styles.weather}>
            {loading ? (
              <ActivityIndicator size="small" color={COLORS.primary} />
            ) : error ? (
              <Text style={styles.weatherError}>—</Text>
            ) : weather ? (
              <>
                <Text style={styles.temperature}>{Math.round(weather.temperature)}°C</Text>
                <Text style={styles.weatherText}>{describeWeather(weather.code)}</Text>
              </>
            ) : null}
          </View>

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

        {error ? <Text style={styles.weatherErrorText}>{error}</Text> : null}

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