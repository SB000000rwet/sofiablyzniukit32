import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { COLORS, RADIUS, SPACING } from '../constants/theme';

export default function AddPlaceForm({ onAdd }) {
  // Стан кожного поля — керовані компоненти
  const [title, setTitle] = useState('');
  const [city, setCity] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  function handleSubmit() {
    const trimmedTitle = title.trim();
    const trimmedCity = city.trim();

    // Валідація: назва і місто обов'язкові
    if (!trimmedTitle || !trimmedCity) {
      setError('Вкажіть назву місця та місто');
      return;
    }
    if (trimmedTitle.length < 3) {
      setError('Назва має містити щонайменше 3 символи');
      return;
    }

    onAdd({
      title: trimmedTitle,
      city: trimmedCity,
      description: description.trim(),
    });

    // Очищаємо форму після успішного додавання
    setTitle('');
    setCity('');
    setDescription('');
    setError('');
  }

  return (
    <View style={styles.form}>
      <Text style={styles.heading}>Нове місце</Text>

      <TextInput
        style={[styles.input, error && !title.trim() && styles.inputError]}
        placeholder="Назва (наприклад, Софійський собор)"
        placeholderTextColor={COLORS.textSecondary}
        value={title}
        onChangeText={(text) => {
          setTitle(text);
          if (error) setError(''); // прибираємо помилку, щойно користувач почав виправляти
        }}
      />

      <TextInput
        style={[styles.input, error && !city.trim() && styles.inputError]}
        placeholder="Місто"
        placeholderTextColor={COLORS.textSecondary}
        value={city}
        onChangeText={(text) => {
          setCity(text);
          if (error) setError('');
        }}
      />

      <TextInput
        style={[styles.input, styles.multiline]}
        placeholder="Опис (необов'язково)"
        placeholderTextColor={COLORS.textSecondary}
        value={description}
        onChangeText={setDescription}
        multiline
        numberOfLines={3}
      />

      {error ? <Text style={styles.errorText}>{error}</Text> : null}

      <Pressable
        onPress={handleSubmit}
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
      >
        <Text style={styles.buttonText}>Додати</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  form: {
    backgroundColor: COLORS.card,
    margin: SPACING.lg,
    padding: SPACING.lg,
    borderRadius: RADIUS.md,
  },
  heading: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    fontSize: 16,
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  multiline: {
    minHeight: 80,
    textAlignVertical: 'top', // для Android: текст починається зверху
  },
  inputError: {
    borderColor: COLORS.danger,
  },
  errorText: {
    color: COLORS.danger,
    marginBottom: SPACING.sm,
  },
  button: {
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.md,
    borderRadius: RADIUS.sm,
    alignItems: 'center',
    marginTop: SPACING.xs,
  },
  buttonPressed: {
    backgroundColor: COLORS.primaryDark,
  },
  buttonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '600',
  },
});