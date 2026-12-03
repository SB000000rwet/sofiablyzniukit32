import { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import ImagePickerField from './ImagePickerField';
import LocationPickerField from './LocationPickerField';
import { COLORS, PLACEHOLDER_IMAGE, RADIUS, SPACING } from '../constants/theme';

export default function AddPlaceForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [city, setCity] = useState('');
  const [description, setDescription] = useState('');
  const [imageUri, setImageUri] = useState(null);
  const [coords, setCoords] = useState(null);

  function handleLocate({ coords: newCoords, city: detectedCity }) {
    setCoords(newCoords);
    if (detectedCity) setCity(detectedCity);
  }

  function handleCityChange(text) {
    setCity(text);
    // місто змінено вручну — старі координати можуть не відповідати новому місту
    setCoords(null);
  }

  function handleSubmit() {
    if (!title.trim() || !city.trim()) {
      Alert.alert('Заповніть форму', 'Назва та місто є обов\'язковими.');
      return;
    }

    onAdd({
      title: title.trim(),
      city: city.trim(),
      description: description.trim(),
      image: imageUri || PLACEHOLDER_IMAGE,
      isFavorite: false,
      // якщо coords немає, PlacesContext сам геокодує місто
      ...(coords && { coords }),
    });
  }

  return (
    <View>
      <ImagePickerField imageUri={imageUri} onChange={setImageUri} />

      <Text style={styles.label}>Назва</Text>
      <TextInput
        style={styles.input}
        value={title}
        onChangeText={setTitle}
        placeholder="Наприклад, Софійський собор"
      />

      <Text style={styles.label}>Місто</Text>
      <TextInput
        style={styles.input}
        value={city}
        onChangeText={handleCityChange}
        placeholder="Київ"
      />

      <LocationPickerField coords={coords} onLocate={handleLocate} />

      <Text style={styles.label}>Опис</Text>
      <TextInput
        style={[styles.input, styles.multiline]}
        value={description}
        onChangeText={setDescription}
        placeholder="Що вам запам'яталося?"
        multiline
      />

      <Pressable
        style={({ pressed }) => [styles.submit, pressed && { opacity: 0.8 }]}
        onPress={handleSubmit}
      >
        <Text style={styles.submitText}>Зберегти місце</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  label: { marginBottom: SPACING.sm, fontWeight: '600', color: COLORS.text },
  input: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    backgroundColor: COLORS.card,
    color: COLORS.text,
  },
  multiline: { minHeight: 90, textAlignVertical: 'top' },
  submit: {
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.md,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  submitText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});