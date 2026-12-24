import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../constants/colors';
import { useMovieStore } from '../store/useMovieStore';
import AppInput from '../components/ui/AppInput';
import AppCard from '../components/ui/AppCard';
import AppButton from '../components/ui/AppButton';
import StatusBadge from '../components/ui/StatusBadge';

export default function CatalogScreen({ navigation }) {
  const movies = useMovieStore((state) => state.movies);
  const loading = useMovieStore((state) => state.loading);
  const error = useMovieStore((state) => state.error);
  const addToWatchlist = useMovieStore((state) => state.addToWatchlist);
  const loadPopular = useMovieStore((state) => state.loadPopular);
  const searchMovies = useMovieStore((state) => state.searchMovies);

  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('all'); // 'all' | 'movie' | 'series'

  // Загружаем популярные фильмы при первом открытии экрана
  useEffect(() => {
    loadPopular();
  }, []);

  // Фильтруем список по выбранной вкладке
  const filteredMovies = movies.filter((item) => {
    return activeTab === 'all' || item.type === activeTab;
  });

  const handleSearchSubmit = () => {
    searchMovies(search);
  };

  const renderMovieItem = ({ item }) => (
    <AppCard
      onPress={() => navigation.navigate('MovieDetails', { movieId: item.id })}
      style={styles.card}
    >
      <Image source={{ uri: item.poster }} style={styles.poster} />
      <View style={styles.info}>
        <View style={styles.topRow}>
          <StatusBadge status={item.type} />
          <View style={styles.ratingBox}>
            <Ionicons name="star" size={14} color={colors.WARNING} />
            <Text style={styles.ratingText}>{item.rating}</Text>
          </View>
        </View>

        <Text style={styles.movieTitle} numberOfLines={1}>
          {item.title}
        </Text>
        <Text style={styles.meta}>
          {item.year} • {item.genre}
        </Text>

        <View style={styles.actionRow}>
          {item.status === 'none' ? (
            <AppButton
              title="+ В мои списки"
              variant="secondary"
              size="sm"
              onPress={() => addToWatchlist(item.id)}
            />
          ) : (
            <StatusBadge status={item.status} />
          )}
        </View>
      </View>
    </AppCard>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Каталог</Text>
        <AppInput
          placeholder="Поиск фильмов и сериалов..."
          value={search}
          onChangeText={(text) => {
            setSearch(text);
            if (text === '') {
              loadPopular();
            }
          }}
          onSubmitEditing={handleSearchSubmit}
          returnKeyType="search"
          icon={<Ionicons name="search-outline" size={18} color={colors.TEXT_MUTED} />}
          style={{ marginBottom: 10 }}
        />

        {/* Вкладки фильтров */}
        <View style={styles.tabs}>
          {[
            { key: 'all', label: 'Популярное' },
            { key: 'movie', label: 'Фильмы' },
            { key: 'series', label: 'Сериалы' },
          ].map((tab) => (
            <TouchableOpacity
              key={tab.key}
              onPress={() => setActiveTab(tab.key)}
              style={[styles.pill, activeTab === tab.key && styles.pillActive]}
            >
              <Text
                style={[styles.pillText, activeTab === tab.key && styles.pillTextActive]}
              >
                {tab.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {loading ? (
        <View style={styles.centerBox}>
          <ActivityIndicator size="large" color={colors.PRIMARY} />
          <Text style={styles.loadingText}>Загружаем фильмы...</Text>
        </View>
      ) : error ? (
        <View style={styles.centerBox}>
          <Text style={styles.errorText}>{error}</Text>
          <AppButton title="Повторить" onPress={loadPopular} style={{ marginTop: 12 }} />
        </View>
      ) : (
        <FlatList
          data={filteredMovies}
          keyExtractor={(item) => item.id}
          renderItem={renderMovieItem}
          contentContainerStyle={styles.list}
          ListEmptyComponent={
            <Text style={styles.emptyText}>Ничего не найдено</Text>
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.BACKGROUND,
  },
  header: {
    backgroundColor: colors.SURFACE,
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.BORDER,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.TEXT_PRIMARY,
    marginBottom: 12,
  },
  tabs: {
    flexDirection: 'row',
    gap: 8,
  },
  pill: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 100,
    backgroundColor: colors.BACKGROUND,
  },
  pillActive: {
    backgroundColor: colors.PRIMARY,
  },
  pillText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.TEXT_SECONDARY,
  },
  pillTextActive: {
    color: '#FFFFFF',
  },
  centerBox: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 14,
    color: colors.TEXT_SECONDARY,
  },
  errorText: {
    fontSize: 15,
    color: colors.ERROR,
    textAlign: 'center',
  },
  list: {
    padding: 16,
    gap: 12,
  },
  card: {
    flexDirection: 'row',
  },
  poster: {
    width: 80,
    height: 115,
    borderRadius: 10,
    backgroundColor: '#E5E7EB',
  },
  info: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'space-between',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  ratingBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingText: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.TEXT_PRIMARY,
  },
  movieTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.TEXT_PRIMARY,
    marginTop: 4,
  },
  meta: {
    fontSize: 13,
    color: colors.TEXT_SECONDARY,
  },
  actionRow: {
    marginTop: 8,
  },
  emptyText: {
    textAlign: 'center',
    color: colors.TEXT_MUTED,
    marginTop: 40,
    fontSize: 15,
  },
});
