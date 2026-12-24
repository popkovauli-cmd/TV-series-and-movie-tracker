import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../../constants/colors';

const getStatusConfig = (status) => {
  switch (status) {
    case 'watched':
      return { label: '✓ Просмотрено', bg: colors.SUCCESS_LIGHT, text: colors.SUCCESS };
    case 'watchlist':
      return { label: 'В моих списках', bg: colors.PRIMARY_LIGHT, text: colors.PRIMARY };
    case 'movie':
      return { label: 'Фильм', bg: '#F3F4F6', text: colors.TEXT_SECONDARY };
    case 'series':
      return { label: 'Сериал', bg: '#F3F4F6', text: colors.TEXT_SECONDARY };
    default:
      return { label: status, bg: '#F3F4F6', text: colors.TEXT_SECONDARY };
  }
};

export default function StatusBadge({ status, style }) {
  const config = getStatusConfig(status);

  return (
    <View style={[styles.badge, { backgroundColor: config.bg }, style]}>
      <Text style={[styles.text, { color: config.text }]}>{config.label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 100,
  },
  text: {
    fontSize: 11,
    fontWeight: '700',
  },
});
