import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text } from 'react-native';
import { HomePage } from '../pages/HomePage';
import { SpotPage } from '../pages/SpotPage';
import { OptionPage } from '../components/exchange/OptionPage';
import { ContractPage } from '../components/exchange/ContractPage';
import Assets from '../pages/Assets';
import Deposit from '../pages/Deposit';
import Withdraw from '../pages/Withdraw';
import Transfer from '../pages/Transfer';
import Bills from '../pages/Bills';
import InviteFriends from '../pages/InviteFriends';
import Loan from '../pages/Loan';
import IEO from '../pages/IEO';
import Invest from '../pages/Invest';
import InvestEarnings from '../pages/InvestEarnings';
import More from '../pages/More';
import { TradeDetailPage } from '../components/exchange/TradeDetailPage';
import { VIPPage } from '../components/exchange/VIPPage';
import { SecurityPage } from '../components/exchange/SecurityPage';
import { KYCPage } from '../components/exchange/KYCPage';
import { KYCL2Page } from '../components/exchange/KYCL2Page';
import { LanguagePage } from '../components/exchange/LanguagePage';
import { AvatarSettingsPage } from '../components/exchange/AvatarSettingsPage';
import { CustomerServicePage } from '../components/exchange/CustomerServicePage';
import { NotificationPage } from '../components/exchange/NotificationPage';
import { MainLayout } from '../components/layout/MainLayout';
import { useTheme } from '../contexts/ThemeContext';
import { isWeb } from '../utils/platform';
import { Home, BarChart2, Flag, TrendingUp, Wallet } from 'lucide-react';

export type RootStackParamList = {
  MainTabs: undefined;
  Home: undefined;
  Trade: undefined;
  Market: undefined;
  Contract: undefined;
  Wallet: undefined;
  Deposit: undefined;
  Withdraw: undefined;
  Transfer: undefined;
  Bills: undefined;
  Invite: undefined;
  Loan: undefined;
  IEO: undefined;
  Invest: undefined;
  InvestEarnings: undefined;
  More: undefined;
  Detail: { symbol?: string };
  VIP: undefined;
  Security: undefined;
  KYC: undefined;
  KYCL2: undefined;
  Language: undefined;
  AvatarSettings: undefined;
  CustomerService: undefined;
  Notification: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator();

// 底部标签导航
function MainTabs() {
  const themeContext = useTheme();
  const colors = themeContext?.colors || {
    primary: '#22C55E',
    textSecondary: '#9ca3af',
    bg: '#ffffff',
    border: 'rgba(0, 0, 0, 0.08)',
  };
  
  return (
    <MainLayout
      onProfileClick={() => {
        // TODO: 打开个人中心抽屉
      }}
      selectedAvatar="avatar-1"
      showVIPBadge={false}
      theme="light"
    >
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.textSecondary,
          tabBarStyle: {
            backgroundColor: colors.bg,
            borderTopColor: colors.border,
            borderTopWidth: 1,
            height: isWeb ? 60 : undefined, // Web 端固定高度
            paddingBottom: isWeb ? 8 : undefined, // Web 端底部内边距
            paddingTop: isWeb ? 8 : undefined, // Web 端顶部内边距
          },
          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: '500',
          },
          tabBarIconStyle: {
            marginTop: isWeb ? 0 : 4, // Web 端不需要额外间距
          },
        }}
      >
        <Tab.Screen 
          name="Home" 
          component={HomePage}
          options={{
            tabBarLabel: '首页',
            tabBarIcon: ({ color, size }) => (
              <Home size={size || 24} color={color} strokeWidth={2} />
            ),
          }}
        />
        <Tab.Screen 
          name="Trade" 
          component={SpotPage}
          options={{
            tabBarLabel: '现货',
            tabBarIcon: ({ color, size }) => (
              <BarChart2 size={size || 24} color={color} strokeWidth={2} />
            ),
          }}
        />
        <Tab.Screen 
          name="Market" 
          component={OptionPage}
          options={{
            tabBarLabel: '期权',
            tabBarIcon: ({ color, size }) => (
              <Flag size={size || 24} color={color} strokeWidth={2} />
            ),
          }}
        />
        <Tab.Screen 
          name="Contract" 
          component={ContractPage}
          options={{
            tabBarLabel: '合约',
            tabBarIcon: ({ color, size }) => (
              <TrendingUp size={size || 24} color={color} strokeWidth={2} />
            ),
          }}
        />
        <Tab.Screen 
          name="Wallet" 
          component={Assets}
          options={{
            tabBarLabel: '资产',
            tabBarIcon: ({ color, size }) => (
              <Wallet size={size || 24} color={color} strokeWidth={2} />
            ),
          }}
        />
      </Tab.Navigator>
    </MainLayout>
  );
}

// 主导航器
export function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          cardStyle: { backgroundColor: '#ffffff' },
        }}
      >
        <Stack.Screen name="MainTabs" component={MainTabs} />
        <Stack.Screen name="Deposit" component={Deposit} />
        <Stack.Screen name="Withdraw" component={Withdraw} />
        <Stack.Screen name="Transfer" component={Transfer} />
        <Stack.Screen name="Bills" component={Bills} />
        <Stack.Screen name="Invite" component={InviteFriends} />
        <Stack.Screen name="Loan" component={Loan} />
        <Stack.Screen name="IEO" component={IEO} />
        <Stack.Screen name="Invest" component={Invest} />
        <Stack.Screen name="InvestEarnings" component={InvestEarnings} />
        <Stack.Screen name="More" component={More} />
        <Stack.Screen 
          name="Detail" 
          component={(props: any) => <TradeDetailPage isDark={false} {...props} />} 
        />
        <Stack.Screen 
          name="VIP" 
          component={(props: any) => <VIPPage theme="light" {...props} />} 
        />
        <Stack.Screen 
          name="Security" 
          component={(props: any) => <SecurityPage theme="light" {...props} />} 
        />
        <Stack.Screen 
          name="KYC" 
          component={(props: any) => <KYCPage theme="light" {...props} />} 
        />
        <Stack.Screen 
          name="KYCL2" 
          component={(props: any) => <KYCL2Page theme="light" {...props} />} 
        />
        <Stack.Screen 
          name="Language" 
          component={(props: any) => <LanguagePage theme="light" {...props} />} 
        />
        <Stack.Screen 
          name="AvatarSettings" 
          component={(props: any) => (
            <AvatarSettingsPage 
              theme="light"
              selectedAvatar="avatar-1"
              onAvatarChange={() => {}}
              nickname="用户"
              onNicknameChange={() => {}}
              showVIPBadge={false}
              onVIPBadgeChange={() => {}}
              {...props}
            />
          )} 
        />
        <Stack.Screen 
          name="CustomerService" 
          component={(props: any) => <CustomerServicePage theme="light" {...props} />} 
        />
        <Stack.Screen 
          name="Notification" 
          component={(props: any) => <NotificationPage theme="light" {...props} />} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

