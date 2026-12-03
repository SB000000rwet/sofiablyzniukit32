import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import MapView, { Callout, Marker } from 'react-native-maps';
import { usePlaces } from '../context/PlacesContext';
import { COLORS, DEFAULT_REGION, SPACING } from '../constants/theme';

// обчислює регіон, у який вміщуються всі точки
function getRegionForPlaces(places) {
  if (places.length === 0) return DEFAULT_REGION;

  const lats = places.map((p) => p.coords.latitude);
  const lngs = places.map((p) => p.coords.longitude);
  const minLat = Math.min(...lats);
  const maxLat = Math.max(...lats);
  const minLng = Math.min(...lngs);
  const maxLng = Math.max(...lngs);

  return {
    latitude: (minLat + maxLat) / 2,
    longitude: (minLng + maxLng) / 2,
    // запас 1.5x і мінімальне значення, щоб одна точка не давала нескінченний зум
    latitudeDelta: Math.max((maxLat - minLat) * 1.5, 0.05),
    longitudeDelta: Math.max((maxLng - minLng) * 1.5, 0.05),
  };
}

export default function MapScreen({ navigation }) {
  const { places, isLoaded } = usePlaces();

  // лише місця, для яких відомі координати
  const placesWithCoords = useMemo(
    () => places.filter((p) => p.coords?.latitude != null && p.coords?.longitude != null),
    [places]
  );

  const initialRegion = useMemo(
    () => getRegionForPlaces(placesWithCoords),
    [placesWithCoords]
  );

  if (!isLoaded) {
    return (
      <View style={styles.center}>
        <Text>Завантаження...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <MapView style={StyleSheet.absoluteFill} initialRegion={initialRegion}>
        {placesWithCoords.map((place) => (
          <Marker
            key={place.id}
            coordinate={place.coords}
            pinColor={place.isFavorite ? 'gold' : 'red'}
          >
            <Callout
              onPress={() => navigation.navigate('PlaceDetails', { placeId: place.id })}
            >
              <View style={styles.callout}>
                <Text style={styles.calloutTitle}>{place.title}</Text>
                <Text style={styles.calloutCity}>{place.city}</Text>
                <Text style={styles.calloutLink}>Детальніше</Text>
              </View>
            </Callout>
          </Marker>
        ))}
      </MapView>

      {placesWithCoords.length === 0 && (
        <View style={styles.banner}>
          <Text style={styles.bannerText}>
            Поки немає місць з координатами. Додайте місце з геолокацією.
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  callout: { minWidth: 160, padding: SPACING.sm },
  calloutTitle: { fontWeight: '700', color: COLORS.text },
  calloutCity: { color: COLORS.textSecondary, marginTop: 2 },
  calloutLink: { color: COLORS.primary, marginTop: SPACING.sm },
  banner: {
    position: 'absolute',
    top: SPACING.md,
    left: SPACING.md,
    right: SPACING.md,
    padding: SPACING.md,
    borderRadius: 8,
    backgroundColor: COLORS.card,
    elevation: 3,
  },
  bannerText: { color: COLORS.text, textAlign: 'center' },
});