import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../constants/colors';
import { useMovieStore } from '../store/useMovieStore';
import AppInput from '../components/ui/AppInput';
import AppButton from '../components/ui/AppButton';

export default function RateMovieScreen({ route, navigation }) {
  const { movieId } = route.params;
  const movies = useMovieStore((state) => state.movies);
  const markAsWatched = useMovieStore((state) => state.markAsWatched);

  const movie = movies.find((m) => m.id === movieId);

  const [selectedRating, setSelectedRating] = useState(movie?.userRating || 8);
  const [note, setNote] = useState(movie?.note || '');

  const handleSave = () => {
    markAsWatched(movieId, selectedRating, note.trim());
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Оценить фильм</Text>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="close" size={24} color={colors.TEXT_PRIMARY} />
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <Text style={styles.movieTitle}>{movie?.title}</Text>
        <Text style={styles.label}>Ваша оценка от 1 до 10:</Text>

        {/* Сетка кнопок от 1 до 10 */}
        <View style={styles.grid}>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => {
            const isSelected = selectedRating === num;
            return (
              <TouchableOpacity
                key={num}
                onPress={() => setSelectedRating(num)}
                style={[styles.numBtn, isSelected && styles.numBtnActive]}
              >
                <Text style={[styles.numText, isSelected && styles.numTextActive]}>
                  {num}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <AppInput
          label="Заметка о фильме (необязательно)"
          placeholder="Поделитесь впечатлениями..."
          multiline={true}
          numberOfLines={4}
          value={note}
          onChangeText={setNote}
        />

        <AppButton
          title="Сохранить в просмотренное"
          size="lg"
          onPress={handleSave}
          style={{ marginTop: 10 }}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.SURFACE,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.BORDER,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.TEXT_PRIMARY,
  },
  content: {
    padding: 20,
  },
  movieTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.PRIMARY,
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.TEXT_PRIMARY,
    marginBottom: 10,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 20,
  },
  numBtn: {
    width: '18%',
    aspectRatio: 1,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.BORDER,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.BACKGROUND,
  },
  numBtnActive: {
    backgroundColor: colors.PRIMARY,
    borderColor: colors.PRIMARY,
  },
  numText: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.TEXT_PRIMARY,
  },
  numTextActive: {
    color: '#FFFFFF',
  },
});
