import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../constants/colors';
import { useMovieStore } from '../store/useMovieStore';
import AppCard from '../components/ui/AppCard';
import AppButton from '../components/ui/AppButton';
import StatusBadge from '../components/ui/StatusBadge';

export default function MyListsScreen({ navigation }) {
  const movies = useMovieStore((state) => state.movies);
  const removeFromList = useMovieStore((state) => state.removeFromList);

  const [tab, setTab] = useState('watchlist'); // 'watchlist' | 'watched'

  const watchlistMovies = movies.filter((m) => m.status === 'watchlist');
  const watchedMovies = movies.filter((m) => m.status === 'watched');

  const currentList = tab === 'watchlist' ? watchlistMovies : watchedMovies;

  const renderItem = ({ item }) => (
    <AppCard
      onPress={() => navigation.navigate('MovieDetails', { movieId: item.id })}
      style={styles.card}
    >
      <Image source={{ uri: item.poster }} style={styles.poster} />
      <View style={styles.info}>
        <View style={styles.rowBetween}>
          <Text style={styles.title} numberOfLines={1}>
            {item.title}
          </Text>
          <TouchableOpacity onPress={() => removeFromList(item.id)}>
            <Ionicons name="trash-outline" size={18} color={colors.TEXT_MUTED} />
          </TouchableOpacity>
        </View>

        <Text style={styles.meta}>
          {item.year} • {item.genre}
        </Text>

        {tab === 'watchlist' ? (
          <AppButton
            title="Отметить просмотренным"
            variant="secondary"
            size="sm"
            onPress={() => navigation.navigate('RateMovie', { movieId: item.id })}
            style={{ marginTop: 10 }}
          />
        ) : (
          <View style={styles.watchedFooter}>
            <StatusBadge status="watched" />
            {item.userRating && (
              <Text style={styles.score}>Оценка: {item.userRating}/10</Text>
            )}
          </View>
        )}
      </View>
    </AppCard>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Мои списки</Text>
        <View style={styles.tabs}>
          <TouchableOpacity
            onPress={() => setTab('watchlist')}
            style={[styles.tabBtn, tab === 'watchlist' && styles.tabBtnActive]}
          >
            <Text style={[styles.tabText, tab === 'watchlist' && styles.tabTextActive]}>
              Хочу посмотреть ({watchlistMovies.length})
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setTab('watched')}
            style={[styles.tabBtn, tab === 'watched' && styles.tabBtnActive]}
          >
            <Text style={[styles.tabText, tab === 'watched' && styles.tabTextActive]}>
              Просмотрено ({watchedMovies.length})
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={currentList}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={styles.emptyText}>В этом списке пока пусто</Text>
        }
      />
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
    gap: 16,
  },
  tabBtn: {
    paddingBottom: 10,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabBtnActive: {
    borderBottomColor: colors.PRIMARY,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.TEXT_SECONDARY,
  },
  tabTextActive: {
    color: colors.PRIMARY,
  },
  list: {
    padding: 16,
    gap: 12,
  },
  card: {
    flexDirection: 'row',
  },
  poster: {
    width: 75,
    height: 105,
    borderRadius: 10,
    backgroundColor: '#E5E7EB',
  },
  info: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'space-between',
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.TEXT_PRIMARY,
    flex: 1,
    marginRight: 8,
  },
  meta: {
    fontSize: 13,
    color: colors.TEXT_SECONDARY,
  },
  watchedFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  score: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.PRIMARY,
  },
  emptyText: {
    textAlign: 'center',
    color: colors.TEXT_MUTED,
    marginTop: 40,
    fontSize: 15,
  },
});
