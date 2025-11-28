import React, { useEffect, ReactNode } from 'react';
import { View, ScrollView } from 'react-native';
import { useTheme } from '../../contexts/ThemeContext';
import { TopBar } from './TopBar';
import { BottomTabs } from './BottomTabs';
import { isWeb } from '../../utils/platform';

// Web 端：直接导入 react-router-dom（ES 模块语法）
// 注意：在 Native 端，即使导入了，只要代码路径不使用它，也不会执行
// Vite 的 tree-shaking 会处理未使用的导入
import { Outlet as RouterOutlet, useLocation as useRouterLocation } from 'react-router-dom';

// 类型声明
declare const window: any;

// 导出供组件使用
const Outlet = RouterOutlet;
const useLocation = useRouterLocation;
let useRoute: any = null;
let useNavigation: any = null;

// Native 端：动态加载 React Navigation（仅在需要时）
if (!isWeb) {
  import('@react-navigation/native').then((navigation) => {
    useRoute = navigation.useRoute;
    useNavigation = navigation.useNavigation;
  }).catch((e) => {
    console.warn('@react-navigation/native not available:', e);
  });
}

interface MainLayoutProps {
  onProfileClick: () => void;
  selectedAvatar?: string;
  showVIPBadge?: boolean;
  theme?: 'dark' | 'light';
  onCustomerServiceClick?: () => void;
  onNotificationClick?: () => void;
  children?: ReactNode; // React Navigation 使用 children
}

// 滚动到顶部组件（Web 端）
function ScrollToTopWeb() {
  // useLocation 必须在组件顶层调用
  const location = useLocation();

  useEffect(() => {
    if (location?.pathname && typeof window !== 'undefined') {
      window.scrollTo(0, 0);
    }
  }, [location?.pathname]);

  return null;
}

// 滚动到顶部组件（Native 端）
function ScrollToTopNative({ scrollViewRef }: { scrollViewRef?: React.RefObject<ScrollView> }) {
  if (isWeb || !useRoute) return null;
  
  const route = useRoute();

  useEffect(() => {
    if (scrollViewRef?.current) {
      scrollViewRef.current.scrollTo({ y: 0, animated: true });
    }
  }, [route.name]);

  return null;
}

export function MainLayout({ 
  onProfileClick, 
  selectedAvatar, 
  showVIPBadge, 
  theme,
  onCustomerServiceClick,
  onNotificationClick,
  children
}: MainLayoutProps) {
  const scrollViewRef = React.useRef<ScrollView>(null);
  
  // Web 端使用 useLocation，Native 端使用 useRoute
  // Hooks 必须在组件顶层调用
  const location = isWeb ? useLocation() : null;
  const route = (!isWeb && useRoute) ? useRoute() : null;
  const navigation = (!isWeb && useNavigation) ? useNavigation() : null;
  
  let currentPath = '/';
  if (isWeb && location) {
    currentPath = location.pathname;
  } else if (!isWeb && route) {
    currentPath = route.name === 'Home' ? '/' : `/${route.name.toLowerCase()}`;
  }
  
  // 主级页面列表
  const mainPages = ['/', '/market', '/trade', '/contract', '/wallet'];
  const isMainPage = mainPages.includes(currentPath);
  
  // 只在首页显示 TopBar
  const showTopBar = currentPath === '/';
  
  // 处理客服点击：如果未提供回调，则使用 React Navigation 导航（Native 端）
  const handleCustomerServiceClick = React.useCallback(() => {
    if (onCustomerServiceClick) {
      onCustomerServiceClick();
    } else if (!isWeb && navigation) {
      // React Native 端：使用 React Navigation 导航
      navigation.navigate('CustomerService' as never);
    }
  }, [onCustomerServiceClick, isWeb, navigation]);
  
  // 处理通知点击：如果未提供回调，则使用 React Navigation 导航（Native 端）
  const handleNotificationClick = React.useCallback(() => {
    if (onNotificationClick) {
      onNotificationClick();
    } else if (!isWeb && navigation) {
      // React Native 端：使用 React Navigation 导航
      navigation.navigate('Notification' as never);
    }
  }, [onNotificationClick, isWeb, navigation]);

  // Web 端和 Native 端都使用 View 作为容器
  return (
    <View style={{ flex: 1 }}>
      {isWeb ? <ScrollToTopWeb /> : <ScrollToTopNative scrollViewRef={scrollViewRef} />}
      {showTopBar && (
        <TopBar 
          onProfileClick={onProfileClick} 
          selectedAvatar={selectedAvatar} 
          showVIPBadge={showVIPBadge} 
          theme={theme}
          onCustomerServiceClick={handleCustomerServiceClick}
          onNotificationClick={handleNotificationClick}
        />
      )}
      {/* 内容区域 - 需要为固定的 TopBar 和 BottomTabs 留出空间 */}
      <View style={[
        { flex: 1 },
        showTopBar && { paddingTop: isWeb ? 60 : 56 }, // TopBar 高度 + 安全区域
        isMainPage && isWeb && { paddingBottom: 60 }, // Web 端 BottomTabs 高度（约 52px）+ 安全区域（约 8px）
        // React Native 端的底部标签栏由 Tab.Navigator 提供，不需要额外的 paddingBottom
      ]}>
        {/* Web 端使用 Outlet，Native 端使用 children */}
        {isWeb ? <Outlet /> : children}
      </View>
      {/* 只在 Web 端显示 BottomTabs，React Native 端由 Tab.Navigator 提供 */}
      {isMainPage && isWeb && <BottomTabs />}
    </View>
  );
}

