import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, StyleSheet, View } from 'react-native';
import { colors } from '../../constants/colors';

export default function AppButton({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  leftIcon = null,
  style,
}) {
  const getVariantStyle = () => {
    switch (variant) {
      case 'secondary':
        return { backgroundColor: colors.PRIMARY_LIGHT, borderColor: 'transparent' };
      case 'outline':
        return { backgroundColor: colors.SURFACE, borderColor: colors.BORDER, borderWidth: 1 };
      case 'danger':
        return { backgroundColor: '#FEE2E2', borderColor: 'transparent' };
      default:
        return { backgroundColor: colors.PRIMARY, borderColor: 'transparent' };
    }
  };

  const getTextColor = () => {
    switch (variant) {
      case 'secondary':
        return colors.PRIMARY;
      case 'outline':
        return colors.TEXT_PRIMARY;
      case 'danger':
        return colors.ERROR;
      default:
        return '#FFFFFF';
    }
  };

  const getSizeStyle = () => {
    switch (size) {
      case 'sm':
        return { paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8 };
      case 'lg':
        return { paddingVertical: 15, paddingHorizontal: 20, borderRadius: 12 };
      default:
        return { paddingVertical: 12, paddingHorizontal: 16, borderRadius: 10 };
    }
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.75}
      style={[
        styles.button,
        getVariantStyle(),
        getSizeStyle(),
        (disabled || loading) && styles.disabled,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={getTextColor()} size="small" />
      ) : (
        <View style={styles.content}>
          {leftIcon && <View style={styles.icon}>{leftIcon}</View>}
          <Text
            style={[
              styles.text,
              { color: getTextColor(), fontSize: size === 'sm' ? 13 : 15 },
            ]}
          >
            {title}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    marginRight: 6,
  },
  text: {
    fontWeight: '600',
  },
  disabled: {
    opacity: 0.5,
  },
});
