import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Home, BarChart2, Flag, TrendingUp, Wallet } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../contexts/ThemeContext';
import { isWeb } from '../../utils/platform';

// Web 端：直接导入 react-router-dom（ES 模块语法）
// 注意：在 Native 端，即使导入了，只要代码路径不使用它，也不会执行
import { useLocation as useRouterLocation, useNavigate as useRouterNavigate } from 'react-router-dom';

// 导出供组件使用
const useLocation = useRouterLocation;
const useNavigate = useRouterNavigate;
let useNavigation: any = null;
let useRoute: any = null;

// Native 端：动态导入 React Navigation（仅在需要时）
if (!isWeb) {
  try {
    const navigation = require('@react-navigation/native');
    useNavigation = navigation.useNavigation;
    useRoute = navigation.useRoute;
  } catch (e) {
    console.warn('@react-navigation/native not available:', e);
  }
}

interface BottomTabsProps {
}

export function BottomTabs({}: BottomTabsProps) {
  const { colors } = useTheme();
  const themeColors = colors || {
    bg: '#ffffff',
    text: '#1a1a1a',
    textSecondary: '#6b7280',
    primary: '#22C55E',
    border: 'rgba(0, 0, 0, 0.08)',
  };
  const { t } = useTranslation();
  
  // Web 端使用 useLocation 和 useNavigate，Native 端使用 useNavigation 和 useRoute
  const location = isWeb && useLocation ? useLocation() : null;
  const navigate = isWeb && useNavigate ? useNavigate() : null;
  const navigation = !isWeb && useNavigation ? useNavigation() : null;
  const route = !isWeb && useRoute ? useRoute() : null;
  
  // 获取当前路径
  let currentPath = '/';
  if (isWeb && location) {
    currentPath = location.pathname;
  } else if (!isWeb && route) {
    // 将路由名称映射到路径
    const routeNameToPath: { [key: string]: string } = {
      'Home': '/',
      'Spot': '/trade',
      'Options': '/market',
      'Contract': '/contract',
      'Assets': '/wallet',
    };
    currentPath = routeNameToPath[route.name] || '/';
  }
  
  // 导航处理函数
  const handleNavigate = (path: string) => {
    if (isWeb && navigate) {
      navigate(path);
    } else if (!isWeb && navigation) {
      // 将路径映射到路由名称
      const pathToRouteName: { [key: string]: string } = {
        '/': 'Home',
        '/trade': 'Spot',
        '/market': 'Options',
        '/contract': 'Contract',
        '/wallet': 'Assets',
      };
      const routeName = pathToRouteName[path] || 'Home';
      navigation.navigate(routeName);
    }
  };

  const tabs = [
    { id: 'home', path: '/', icon: Home, labelKey: 'navigation.home' },
    { id: 'trade', path: '/trade', icon: BarChart2, labelKey: 'navigation.spot' },
    { id: 'market', path: '/market', icon: Flag, labelKey: 'navigation.option', isCenter: true },
    { id: 'contract', path: '/contract', icon: TrendingUp, labelKey: 'navigation.contract' },
    { id: 'wallet', path: '/wallet', icon: Wallet, labelKey: 'navigation.wallet' },
  ];

  // 使用 SafeAreaView 处理安全区域（iOS 底部安全区域等）
  const Container = isWeb ? View : SafeAreaView;
  const containerProps = isWeb ? {} : { edges: ['bottom'] as const };
  
  return (
    <Container 
      style={[
        styles.nav,
        {
          backgroundColor: themeColors.bg,
          borderTopWidth: 1,
          borderTopColor: themeColors.border,
        },
        // Web 端使用 fixed，Native 端使用 absolute
        isWeb && { position: 'fixed' as any },
      ]}
      {...containerProps}
    >
      <View style={styles.tabsContainer}>
        {tabs.map((tab, index) => {
          const isActive = currentPath === tab.path;
          const IconComponent = tab.icon;
          
          // Center button - flat design
          if (tab.isCenter) {
            return (
              <TouchableOpacity
                key={index}
                onPress={() => handleNavigate(tab.path)}
                activeOpacity={0.7}
                style={styles.tabButton}
              >
                <IconComponent 
                  size={24}
                  style={{ 
                    color: isActive ? themeColors.primary : themeColors.textSecondary,
                  }}
                  strokeWidth={isActive ? 2 : 1.5}
                />
                
                <Text 
                  style={[
                    styles.tabLabel,
                    { 
                      color: isActive ? themeColors.primary : themeColors.textSecondary,
                    }
                  ]}
                >
                  {t(tab.labelKey)}
                </Text>
              </TouchableOpacity>
            );
          }
          
          // Regular tabs - flat design
          return (
            <TouchableOpacity
              key={index}
              onPress={() => handleNavigate(tab.path)}
              activeOpacity={0.7}
              style={styles.tabButton}
            >
              <IconComponent 
                size={24}
                style={{ 
                  color: isActive ? themeColors.primary : themeColors.textSecondary,
                }}
                strokeWidth={isActive ? 2 : 1.5}
              />
              
              <Text 
                style={[
                  styles.tabLabel,
                  { 
                    color: isActive ? themeColors.primary : themeColors.textSecondary,
                  }
                ]}
              >
                {t(tab.labelKey)}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </Container>
  );
}

const styles = StyleSheet.create({
  nav: {
    position: 'absolute', // Native 端使用 absolute，Web 端通过内联样式覆盖为 fixed
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 50,
  },
  tabsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 8, // px-2
    paddingVertical: 8, // py-2
    paddingBottom: 8, // safe-area-bottom (在 Web 端可能需要额外处理)
  },
  tabButton: {
    flexDirection: 'column',
    alignItems: 'center',
    gap: 2, // gap-0.5
    paddingHorizontal: 16, // px-4
  },
  tabLabel: {
    fontSize: 12, // text-xs
    marginTop: 2, // gap-0.5
  },
});
