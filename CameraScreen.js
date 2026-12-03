import { useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING } from '../constants/theme';

export default function CameraScreen({ navigation, route }) {
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState('back');
  const [isTaking, setIsTaking] = useState(false);
  const cameraRef = useRef(null);

  if (!permission) return <View style={styles.container} />;

  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text style={styles.text}>Потрібен доступ до камери</Text>
        <Pressable style={styles.grant} onPress={requestPermission}>
          <Text style={styles.grantText}>Надати доступ</Text>
        </Pressable>
      </View>
    );
  }

  async function handleShot() {
    if (isTaking) return;
    setIsTaking(true);
    try {
      const photo = await cameraRef.current?.takePictureAsync({ quality: 0.6 });
      if (photo) {
        // повертаємо URI на екран, з якого відкрили камеру
        route.params?.onPhoto?.(photo.uri);
        navigation.goBack();
      }
    } finally {
      setIsTaking(false);
    }
  }

  return (
    <View style={styles.container}>
      <CameraView ref={cameraRef} style={styles.camera} facing={facing} />
      <View style={styles.controls}>
        <Pressable onPress={() => setFacing((f) => (f === 'back' ? 'front' : 'back'))}>
          <Ionicons name="camera-reverse" size={36} color="#fff" />
        </Pressable>
        <Pressable style={styles.shutter} onPress={handleShot} />
        <Pressable onPress={() => navigation.goBack()}>
          <Ionicons name="close" size={36} color="#fff" />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  camera: { flex: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: SPACING.md },
  text: { color: COLORS.text },
  grant: { backgroundColor: COLORS.primary, padding: SPACING.md, borderRadius: 8 },
  grantText: { color: '#fff', fontWeight: '600' },
  controls: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: SPACING.lg,
  },
  shutter: { width: 72, height: 72, borderRadius: 36, borderWidth: 5, borderColor: '#fff' },
});