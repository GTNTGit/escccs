/**
 * Web 端 App 组件
 * 使用 react-router-dom 进行路由
 */
import React, { useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { BalanceProvider } from './contexts/BalanceContext';
import { createRoutes, RouteConfig } from './routes';
// Web 端：通过 Vite 别名自动使用 react-native-web
import { View, Text, StyleSheet } from 'react-native';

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

// 渲染路由的辅助函数
const renderRoutes = (routes: RouteConfig[]): React.ReactNode => {
  return routes.map((route, index) => {
    const key = route.path || `route-${index}`;
    
    const element = route.elementFactory 
      ? route.elementFactory({})
      : route.element 
        ? React.createElement(route.element)
        : undefined;

    if (route.children && route.children.length > 0) {
      return (
        <Route key={key} path={route.path} element={element}>
          {renderRoutes(route.children)}
        </Route>
      );
    }

    return (
      <Route key={key} path={route.path} element={element} />
    );
  });
};

function AppContent() {
  const [theme, setTheme] = useState<'dark' | 'light' | 'gold' | 'tiffany'>('light');
  const colors = themes[theme];
  const navigate = useNavigate();

  // 使用 Web 路由配置
  const routes = createRoutes(
    theme,
    'avatar-1',
    true,
    '用户',
    () => {},
    () => {},
    () => {},
    () => {},
    () => navigate('/customer-service'),
    () => {}
  );

  return (
    <ThemeProvider value={{ theme, setTheme, colors }}>
      <BalanceProvider>
        <View style={[styles.container, { backgroundColor: colors.bg }]}>
          <Routes>
            {renderRoutes(routes)}
            <Route path="*" element={<View><Text>404 Not Found</Text></View>} />
          </Routes>
        </View>
      </BalanceProvider>
    </ThemeProvider>
  );
}

export default function App() {
  return <AppContent />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    minHeight: '100vh',
  },
});

