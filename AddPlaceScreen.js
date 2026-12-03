import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet } from 'react-native';
import AddPlaceForm from '../components/AddPlaceForm';
import { usePlaces } from '../context/PlacesContext';
import { COLORS } from '../constants/theme';

export default function AddPlaceScreen({ navigation }) {
  const { addPlace } = usePlaces();

  async function handleAdd(data) {
    await addPlace(data);  // чекаємо геокодування та додавання
    navigation.goBack();   // закриваємо модальне вікно
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView keyboardShouldPersistTaps="handled">
        <AddPlaceForm onAdd={handleAdd} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
});