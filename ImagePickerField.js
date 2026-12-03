import { Alert, Image, Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, PLACEHOLDER_IMAGE, RADIUS, SPACING } from '../constants/theme';

const PICKER_OPTIONS = {
  mediaTypes: ['images'],
  allowsEditing: true, // обрізання перед збереженням
  aspect: [4, 3],
  quality: 0.6,        // стискаємо, щоб не зберігати фото на 10 МБ
};

function showSettingsAlert(what) {
  Alert.alert(
    'Немає доступу',
    Доступ до ${what} заборонено. Увімкніть його в налаштуваннях телефону.,
    [
      { text: 'Скасувати', style: 'cancel' },
      { text: 'Налаштування', onPress: () => Linking.openSettings() },
    ]
  );
}

export default function ImagePickerField({ imageUri, onChange }) {
  async function handleTakePhoto() {
    const { granted, canAskAgain } = await ImagePicker.requestCameraPermissionsAsync();
    if (!granted) {
      if (!canAskAgain) showSettingsAlert('камери');
      return;
    }

    const result = await ImagePicker.launchCameraAsync(PICKER_OPTIONS);
    if (!result.canceled) {
      onChange(result.assets[0].uri);
    }
  }

  async function handlePickFromGallery() {
    // на сучасних Android/iOS системний вибірник фото працює без окремого дозволу
    const result = await ImagePicker.launchImageLibraryAsync(PICKER_OPTIONS);
    if (!result.canceled) {
      onChange(result.assets[0].uri);
    }
  }

  return (
    <View style={styles.container}>
      <Image
        source={{ uri: imageUri || PLACEHOLDER_IMAGE }}
        style={styles.preview}
      />
      {!imageUri && <Text style={styles.hint}>Фото ще не додано</Text>}

      <View style={styles.row}>
        <Pressable
          style={({ pressed }) => [styles.button, pressed && styles.pressed]}
          onPress={handleTakePhoto}
        >
          <Ionicons name="camera" size={20} color={COLORS.primary} />
          <Text style={styles.buttonText}>Зробити фото</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [styles.button, pressed && styles.pressed]}
          onPress={handlePickFromGallery}
        >
          <Ionicons name="images" size={20} color={COLORS.primary} />
          <Text style={styles.buttonText}>З галереї</Text>
        </Pressable>
      </View>

      {imageUri && (
        <Pressable onPress={() => onChange(null)}>
          <Text style={styles.remove}>Видалити фото</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: SPACING.md },
  preview: {
    width: '100%',
    aspectRatio: 4 / 3,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.border,
  },
  hint: { marginTop: SPACING.sm, color: COLORS.textSecondary, textAlign: 'center' },
  row: { flexDirection: 'row', gap: SPACING.sm, marginTop: SPACING.sm },
  button: {
    flex: 1,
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
  remove: { marginTop: SPACING.sm, color: COLORS.danger, textAlign: 'center' },
});