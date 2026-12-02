import { StyleSheet, Text, View } from 'react-native';

// Допоміжна функція: правильна форма слова «місце» для числа
function pluralizePlaces(count) {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return 'місце';
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return 'місця';
  return 'місць';
}

export default function Header({ title, count }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>
          {count} {pluralizePlaces(count)}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',          // елементи в рядок
    justifyContent: 'space-between', // заголовок ліворуч, бейдж праворуч
    alignItems: 'center',          // вирівнювання по вертикалі
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#ffffff',
    borderBottomWidth: StyleSheet.hairlineWidth, // найтонша лінія для екрана
    borderBottomColor: '#cbd5e1',
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#0f172a',
  },
  badge: {
    backgroundColor: '#dbeafe',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,             // «пігулка»: дуже великий радіус
  },
  badgeText: {
    color: '#1d4ed8',
    fontSize: 13,
    fontWeight: '600',
  },
});