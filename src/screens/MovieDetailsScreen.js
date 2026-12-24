import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { WebView } from 'react-native-webview';
import { colors } from '../constants/colors';
import { useMovieStore } from '../store/useMovieStore';
import AppButton from '../components/ui/AppButton';
import StatusBadge from '../components/ui/StatusBadge';
import AppCard from '../components/ui/AppCard';

export default function MovieDetailsScreen({ route, navigation }) {
  const { movieId } = route.params;
  const movies = useMovieStore((state) => state.movies);
  const addToWatchlist = useMovieStore((state) => state.addToWatchlist);
  const loadMovieDetails = useMovieStore((state) => state.loadMovieDetails);

  const [showPlayer, setShowPlayer] = useState(false);

  const movie = movies.find((m) => m.id === movieId);

  useEffect(() => {
    setShowPlayer(false);
    loadMovieDetails(movieId);
  }, [movieId]);

  if (!movie) return null;

  const similarMovies = movies.filter(
    (m) => m.id !== movie.id && m.genre === movie.genre
  );

  // Если API не вернул конкретный трейлер, формируем ссылку на страницу фильма на Кинопоиске
  const playerUrl =
    movie.trailerUrl || `https://kinopoisk.ru{movie.id}/`;

  return (
    <SafeAreaView style={styles.container}>
      {/* Шапка */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={colors.TEXT_PRIMARY} />
        </TouchableOpacity>
        <Text style={styles.topBarTitle} numberOfLines={1}>
          {movie.title}
        </Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.hero}>
          <Image source={{ uri: movie.poster }} style={styles.poster} />
          <View style={styles.heroInfo}>
            <StatusBadge status={movie.type} />
            <Text style={styles.title}>
              {movie.title} ({movie.year})
            </Text>
            <Text style={styles.genre}>{movie.genre}</Text>

            <View style={styles.ratingRow}>
              <Ionicons name="star" size={18} color={colors.WARNING} />
              <Text style={styles.rating}>{movie.rating}</Text>
              {movie.userRating && (
                <Text style={styles.userRating}> • Ваша: {movie.userRating}/10</Text>
              )}
            </View>
          </View>
        </View>

        {/* Кнопка открытия видеоплеера */}
        <AppButton
          title={showPlayer ? 'Закрыть трейлер' : '▶ Смотреть трейлер'}
          variant={showPlayer ? 'outline' : 'primary'}
          size="lg"
          onPress={() => setShowPlayer(!showPlayer)}
          style={{ marginBottom: 12 }}
        />

        {/* Встроенный видеоплеер WebView */}
        {showPlayer && (
          <View style={styles.playerContainer}>
            <WebView
              source={{ uri: playerUrl }}
              style={styles.webview}
              allowsFullscreenVideo={true}
              javaScriptEnabled={true}
              domStorageEnabled={true}
            />
          </View>
        )}

        {/* Кнопки списков */}
        <View style={styles.buttonsRow}>
          <AppButton
            title={movie.status === 'watchlist' ? 'В моих списках' : '+ В мои списки'}
            variant={movie.status === 'watchlist' ? 'secondary' : 'outline'}
            onPress={() => addToWatchlist(movie.id)}
            style={{ flex: 1 }}
          />
          <AppButton
            title={movie.status === 'watched' ? 'Изменить оценку' : 'Уже посмотрел(а)'}
            variant="secondary"
            onPress={() => navigation.navigate('RateMovie', { movieId: movie.id })}
            style={{ flex: 1 }}
          />
        </View>

        {/* Описание */}
        <Text style={styles.sectionTitle}>Описание</Text>
        <Text style={styles.description}>{movie.description}</Text>

        {movie.note ? (
          <AppCard style={styles.noteCard}>
            <Text style={styles.noteLabel}>Ваша заметка:</Text>
            <Text style={styles.noteText}>{movie.note}</Text>
          </AppCard>
        ) : null}

        {/* В главных ролях */}
        {movie.cast && movie.cast.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>В главных ролях</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.horizontal}
            >
              {movie.cast.map((actor, index) => (
                <View key={index} style={styles.actorChip}>
                  <Ionicons name="person-circle-outline" size={28} color={colors.PRIMARY} />
                  <Text style={styles.actorName}>{actor}</Text>
                </View>
              ))}
            </ScrollView>
          </>
        )}

        {/* Похожие фильмы */}
        {similarMovies.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>Похожие</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {similarMovies.map((sim) => (
                <TouchableOpacity
                  key={sim.id}
                  onPress={() => navigation.push('MovieDetails', { movieId: sim.id })}
                  style={styles.similarCard}
                >
                  <Image source={{ uri: sim.poster }} style={styles.similarPoster} />
                  <Text style={styles.similarTitle} numberOfLines={1}>
                    {sim.title}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.BACKGROUND,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: colors.SURFACE,
    borderBottomWidth: 1,
    borderBottomColor: colors.BORDER,
  },
  backBtn: {
    padding: 4,
  },
  topBarTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.TEXT_PRIMARY,
    maxWidth: '75%',
  },
  content: {
    padding: 16,
  },
  hero: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  poster: {
    width: 110,
    height: 160,
    borderRadius: 12,
    backgroundColor: '#E5E7EB',
  },
  heroInfo: {
    flex: 1,
    marginLeft: 14,
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.TEXT_PRIMARY,
    marginTop: 8,
  },
  genre: {
    fontSize: 14,
    color: colors.TEXT_SECONDARY,
    marginTop: 4,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  rating: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.TEXT_PRIMARY,
    marginLeft: 4,
  },
  userRating: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.PRIMARY,
  },
  playerContainer: {
    height: 215,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#000',
    marginBottom: 16,
  },
  webview: {
    flex: 1,
  },
  buttonsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.TEXT_PRIMARY,
    marginBottom: 8,
    marginTop: 8,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.TEXT_SECONDARY,
    marginBottom: 14,
  },
  noteCard: {
    backgroundColor: colors.PRIMARY_LIGHT,
    borderColor: 'transparent',
    marginBottom: 14,
  },
  noteLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.PRIMARY,
    marginBottom: 4,
  },
  noteText: {
    fontSize: 14,
    color: colors.TEXT_PRIMARY,
  },
  horizontal: {
    marginBottom: 16,
  },
  actorChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.SURFACE,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.BORDER,
    marginRight: 8,
    gap: 6,
  },
  actorName: {
    fontSize: 13,
    fontWeight: '500',
    color: colors.TEXT_PRIMARY,
  },
  similarCard: {
    width: 100,
    marginRight: 10,
  },
  similarPoster: {
    width: 100,
    height: 140,
    borderRadius: 10,
    backgroundColor: '#E5E7EB',
    marginBottom: 4,
  },
  similarTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.TEXT_PRIMARY,
  },
});
