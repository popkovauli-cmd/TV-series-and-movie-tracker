import React from 'react';
import { View, Text, Switch, StyleSheet, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../constants/colors';
import { useUserStore } from '../store/useUserStore';
import { useMovieStore } from '../store/useMovieStore';
import AppCard from '../components/ui/AppCard';
import AppButton from '../components/ui/AppButton';

export default function ProfileScreen() {
  const user = useUserStore((state) => state.user);
  const notificationsEnabled = useUserStore((state) => state.notificationsEnabled);
  const toggleNotifications = useUserStore((state) => state.toggleNotifications);
  const logout = useUserStore((state) => state.logout);

  const movies = useMovieStore((state) => state.movies);

  // Считаем статистику на основе просмотренных фильмов
  const watched = movies.filter((m) => m.status === 'watched');
  const rated = watched.filter((m) => m.userRating !== null);
  const avgRating =
    rated.length > 0
      ? (rated.reduce((sum, m) => sum + m.userRating, 0) / rated.length).toFixed(1)
      : '—';

  const favoriteGenre = watched.length > 0 ? watched[0].genre : 'Не определён';

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Профиль</Text>
      </View>

      <View style={styles.content}>
        {/* Карточка пользователя */}
        <AppCard style={styles.userCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {user?.name ? user.name[0].toUpperCase() : 'Ю'}
            </Text>
          </View>
          <View style={{ marginLeft: 14 }}>
            <Text style={styles.userName}>{user?.name || 'Юлия'}</Text>
            <Text style={styles.userEmail}>{user?.email || 'yulia@kinotracker.ru'}</Text>
          </View>
        </AppCard>

        {/* Блок статистики */}
        <Text style={styles.sectionTitle}>Статистика</Text>
        <View style={styles.statsRow}>
          <AppCard style={styles.statBox}>
            <Text style={styles.statNumber}>{watched.length}</Text>
            <Text style={styles.statLabel}>Просмотрено</Text>
          </AppCard>

          <AppCard style={styles.statBox}>
            <Text style={styles.statNumber}>{avgRating}</Text>
            <Text style={styles.statLabel}>Средняя оценка</Text>
          </AppCard>
        </View>

        <AppCard style={styles.genreCard}>
          <Ionicons name="film-outline" size={20} color={colors.PRIMARY} />
          <Text style={styles.genreText}>
            Любимый жанр: <Text style={{ fontWeight: '700' }}>{favoriteGenre}</Text>
          </Text>
        </AppCard>

        {/* Настройки */}
        <Text style={styles.sectionTitle}>Настройки</Text>
        <AppCard style={styles.settingRow}>
          <Text style={styles.settingLabel}>Уведомления о новинках</Text>
          <Switch
            value={notificationsEnabled}
            onValueChange={toggleNotifications}
            trackColor={{ false: colors.BORDER, true: colors.PRIMARY }}
          />
        </AppCard>

        <AppButton
          title="Выйти из аккаунта"
          variant="danger"
          size="lg"
          onPress={logout}
          style={{ marginTop: 24 }}
        />
      </View>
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
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.BORDER,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.TEXT_PRIMARY,
  },
  content: {
    padding: 16,
  },
  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.PRIMARY_LIGHT,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.PRIMARY,
  },
  userName: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.TEXT_PRIMARY,
  },
  userEmail: {
    fontSize: 13,
    color: colors.TEXT_SECONDARY,
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.TEXT_PRIMARY,
    marginBottom: 10,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 16,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.PRIMARY,
  },
  statLabel: {
    fontSize: 13,
    color: colors.TEXT_SECONDARY,
    marginTop: 4,
  },
  genreCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 20,
  },
  genreText: {
    fontSize: 14,
    color: colors.TEXT_PRIMARY,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  settingLabel: {
    fontSize: 15,
    color: colors.TEXT_PRIMARY,
  },
});
