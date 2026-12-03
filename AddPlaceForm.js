import { useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { COLORS, RADIUS, SPACING } from '../constants/theme';

export default function AddPlaceForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [city, setCity] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit() {
    if (isSubmitting) return; // захист від подвійного натискання

    const trimmedTitle = title.trim();
    const trimmedCity = city.trim();

    if (!trimmedTitle || !trimmedCity) {
      setError('Вкажіть назву місця та місто');
      return;
    }
    if (trimmedTitle.length < 3) {
      setError('Назва має містити щонайменше 3 символи');
      return;
    }

    setIsSubmitting(true);
    try {
      // onAdd тепер асинхронна — чекаємо завершення
      await onAdd({
        title: trimmedTitle,
        city: trimmedCity,
        description: description.trim(),
      });
      setTitle('');
      setCity('');
      setDescription('');
      setError('');
    } finally {
      setIsSubmitting(false);
    }
  }

  // return (...) — розмітка форми без змін, крім кнопки «Додати» (див. нижче)
}