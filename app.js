import React from 'react';

import {
  View,
  Text,
  Image,
  Pressable,
  Alert,
  StyleSheet
} from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Мій перший мобільний застосунок
      </Text>

      <Image
        source={{
          uri: 'https://picsum.photos/300/200'
        }}
        style={styles.image}
      />

      <Text style={styles.name}>
        Студентка: Софія Близнюк
      </Text>

      <Text style={styles.group}>
        Група: ІТ-32
      </Text>

      <Text style={styles.description}>
        Це мій перший мобільний застосунок,
        створений за допомогою React Native.
        Він демонструє основні компоненти,
        стилізацію та інтерактивність.
      </Text>

      <Pressable
        style={styles.button}
        onPress={() =>
          Alert.alert(
            'Вітаю!',
            'Ви створили свій перший застосунок!'
          )
        }
      >
        <Text style={styles.buttonText}>
          Привітатися
        </Text>
      </Pressable>

      <Pressable
        style={styles.infoButton}
        onPress={() =>
          Alert.alert(
            'Про застосунок',
            'Цей застосунок створений на React Native. Він містить інформацію про студента, зображення та інтерактивні кнопки.'
          )
        }
      >
        <Text style={styles.buttonText}>
          Про застосунок
        </Text>
      </Pressable>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EAF2F8',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1A5276',
    textAlign: 'center',
    marginBottom: 25,
  },

  image: {
    width: 250,
    height: 160,
    borderRadius: 15,
    marginBottom: 20,
  },

  name: {
    fontSize: 20,
    color: '#17202A',
    fontWeight: 'bold',
    marginBottom: 10,
  },

  group: {
    fontSize: 18,
    color: '#2874A6',
    marginBottom: 15,
  },

  description: {
    fontSize: 16,
    color: '#566573',
    textAlign: 'center',
    marginBottom: 25,
    lineHeight: 24,
  },

  button: {
    backgroundColor: '#2874A6',
    paddingVertical: 14,
    paddingHorizontal: 35,
    borderRadius: 10,
    marginBottom: 12,
    width: '100%',
    alignItems: 'center',
  },

  infoButton: {
    backgroundColor: '#239B56',
    paddingVertical: 14,
    paddingHorizontal: 35,
    borderRadius: 10,
    width: '100%',
    alignItems: 'center',
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
  },
}