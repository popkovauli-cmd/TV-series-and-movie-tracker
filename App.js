import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './src/navigation/AppNavigator';
import { colors } from './src/constants/colors';
import { useUserStore } from './src/store/useUserStore';

const AppTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: colors.BACKGROUND,
    card: colors.SURFACE,
    text: colors.TEXT_PRIMARY,
    border: colors.BORDER,
    primary: colors.PRIMARY,
  },
};

export default function App() {
  const isAuthenticated = useUserStore((state) => state.isAuthenticated);

  return (
    <SafeAreaProvider>
      <NavigationContainer theme={AppTheme}>
        <StatusBar style="dark" backgroundColor={colors.SURFACE} />
        <AppNavigator isAuthenticated={isAuthenticated} />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
