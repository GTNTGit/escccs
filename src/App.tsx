import React, { useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { ThemeProvider } from './contexts/ThemeContext';
import { BalanceProvider } from './contexts/BalanceContext';
import { AppNavigator } from './navigation/AppNavigator';
import { StatusBar, StyleSheet } from 'react-native';

const themes = {
  dark: {
    bg: '#1a1d29',
    cardBg: '#252938',
    border: 'rgba(255, 255, 255, 0.12)',
    text: '#ffffff',
    textSecondary: '#9ca3af',
    primary: '#22C55E',
    primaryGradient: ['#4ADE80', '#22C55E'],
    success: '#16A34A',
    danger: '#ef4444',
    warning: '#22C55E',
    isDark: true,
  },
  light: {
    bg: '#ffffff',
    cardBg: '#ffffff',
    border: 'rgba(0, 0, 0, 0.08)',
    text: '#1a1a1a',
    textSecondary: '#6b7280',
    primary: '#22C55E',
    primaryGradient: ['#4ADE80', '#22C55E'],
    success: '#16A34A',
    danger: '#ef4444',
    warning: '#22C55E',
    isDark: false,
  },
  gold: {
    bg: '#f8f9fa',
    cardBg: '#ffffff',
    border: 'rgba(0, 0, 0, 0.08)',
    text: '#1a1a1a',
    textSecondary: '#6b7280',
    primary: '#D97706',
    primaryGradient: ['#F59E0B', '#D97706'],
    success: '#10b981',
    danger: '#ef4444',
    warning: '#F59E0B',
  },
  tiffany: {
    bg: '#f8f9fa',
    cardBg: '#ffffff',
    border: 'rgba(0, 0, 0, 0.08)',
    text: '#1a1a1a',
    textSecondary: '#6b7280',
    primary: '#0ABAB5',
    primaryGradient: ['#5FD4D0', '#0ABAB5'],
    success: '#10b981',
    danger: '#ef4444',
    warning: '#0ABAB5',
  }
};

function AppContent() {
  const [theme, setTheme] = useState<'dark' | 'light' | 'gold' | 'tiffany'>('light');
  const colors = themes[theme];

  return (
    <ThemeProvider value={{ theme, setTheme, colors }}>
      <BalanceProvider>
        <StatusBar
          barStyle={theme === 'dark' ? 'light-content' : 'dark-content'}
          backgroundColor={colors.bg}
            />
        <AppNavigator />
      </BalanceProvider>
    </ThemeProvider>
  );
}

export default function App() {
  return (
    <GestureHandlerRootView style={styles.container}>
      <SafeAreaProvider>
        <AppContent />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
