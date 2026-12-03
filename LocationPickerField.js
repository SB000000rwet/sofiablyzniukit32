import { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Linking,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import * as Location from 'expo-location';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS, SPACING } from '../constants/theme';

export default function LocationPickerField({ coords, onLocate }) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Запит дозволу з обробкою заблокованого стану
  async function ensurePermission() {
    const { status, canAskAgain } =
      await Location.requestForegroundPermissionsAsync();

    if (status === 'granted') return true;

    if (!canAskAgain) {
      Alert.alert(
        'Доступ до геолокації заблоковано',
        'Щоб визначати місцезнаходження, увімкніть дозвіл у налаштуваннях телефону.',
        [
          { text: 'Скасувати', style: 'cancel' },
          { text: 'Налаштування', onPress: () => Linking.openSettings() },
        ]
      );
    } else {
      setError('Без дозволу визначити місцезнаходження неможливо. Введіть місто вручну.');
    }
    return false;
  }

  async function handleLocate() {
    setError(null);
    const allowed = await ensurePermission();
    if (!allowed) return;

    setIsLoading(true);
    try {
      // перевіряємо, чи увімкнена служба геолокації (GPS) на пристрої
      const enabled = await Location.hasServicesEnabledAsync();
      if (!enabled) {
        setError('Увімкніть геолокацію на пристрої та спробуйте ще раз.');
        return;
      }

      const position = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });
      const { latitude, longitude } = position.coords;

      // координати -> адреса
      let city = '';
      try {
        const [address] = await Location.reverseGeocodeAsync({ latitude, longitude });
        city = address?.city ?? address?.subregion ?? address?.region ?? '';
      } catch {
        // геокодування може не спрацювати без інтернету — координати все одно зберігаємо
      }

      onLocate({ coords: { latitude, longitude }, city });
    } catch (e) {
      setError('Не вдалося визначити місцезнаходження. Спробуйте ще раз.');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <Pressable
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}
        onPress={handleLocate}
        disabled={isLoading}
      >
        {isLoading ? (
          <ActivityIndicator color={COLORS.primary} />
        ) : (
          <Ionicons name="locate" size={20} color={COLORS.primary} />
        )}
        <Text style={styles.buttonText}>Моє місцезнаходження</Text>
      </Pressable>

      {coords && (
        <Text style={styles.coords}>
          {coords.latitude.toFixed(5)}, {coords.longitude.toFixed(5)}
        </Text>
      )}
      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: SPACING.md },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
    paddingVertical: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderRadius: RADIUS.md,
  },
  pressed: { opacity: 0.6 },
  buttonText: { color: COLORS.primary, fontWeight: '600' },
  coords: { marginTop: SPACING.sm, color: COLORS.textSecondary, textAlign: 'center' },
  error: { marginTop: SPACING.sm, color: COLORS.danger, textAlign: 'center' },
});