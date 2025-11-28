import React from 'react';
import { RouteObject } from 'react-router-dom';
import { MainLayout } from './components/layout/MainLayout';
import { HomePage } from './pages/HomePage';
import { SpotPage } from './pages/SpotPage';
import { OptionPage } from './components/exchange/OptionPage';
import { ContractPage } from './components/exchange/ContractPage';
import { TradeDetailPage } from './components/exchange/TradeDetailPage';
import { VIPPage } from './components/exchange/VIPPage';
import { SecurityPage } from './components/exchange/SecurityPage';
import { KYCPage } from './components/exchange/KYCPage';
import { KYCL2Page } from './components/exchange/KYCL2Page';
import { LanguagePage } from './components/exchange/LanguagePage';
import { AvatarSettingsPage } from './components/exchange/AvatarSettingsPage';
import { CustomerServicePage } from './components/exchange/CustomerServicePage';
import { NotificationPage } from './components/exchange/NotificationPage';
import Assets from './pages/Assets';
import Transfer from './pages/Transfer';
import Deposit from './pages/Deposit';
import Withdraw from './pages/Withdraw';
import Bills from './pages/Bills';
import InviteFriends from './pages/InviteFriends';
import Loan from './pages/Loan';
import IEO from './pages/IEO';
import Invest from './pages/Invest';
import InvestEarnings from './pages/InvestEarnings';
import More from './pages/More';

// 路由配置类型
export interface RouteConfig extends Omit<RouteObject, 'element' | 'children'> {
  path: string;
  element?: React.ComponentType<any>;
  elementFactory?: (props: any) => React.ReactElement;
  children?: RouteConfig[];
  layout?: boolean;
  meta?: {
    title?: string;
    requiresAuth?: boolean;
    [key: string]: any;
  };
}

// 路由配置数据
export const createRoutes = (
  theme: 'dark' | 'light' | 'gold' | 'tiffany',
  selectedAvatar: string,
  showVIPBadge: boolean,
  nickname: string,
  setSelectedAvatar: (avatar: string) => void,
  setNickname: (nickname: string) => void,
  setShowVIPBadge: (show: boolean) => void,
  setDrawerOpen: (open: boolean) => void,
  handleCustomerServiceClick: () => void,
  handleNotificationClick: () => void
): RouteConfig[] => {
  return [
    // 嵌套路由 - 使用 MainLayout
    {
      path: '/',
      layout: true,
      elementFactory: () => (
        <MainLayout
          onProfileClick={() => setDrawerOpen(true)}
          selectedAvatar={selectedAvatar}
          showVIPBadge={showVIPBadge}
          theme={theme === 'dark' ? 'dark' : 'light'}
          onCustomerServiceClick={handleCustomerServiceClick}
          onNotificationClick={handleNotificationClick}
        />
      ),
      children: [
        {
          path: '/',
          element: HomePage,
          meta: { title: '首页' },
        },
        {
          path: '/trade',
          element: SpotPage,
          meta: { title: '现货交易' },
        },
        {
          path: '/market',
          element: OptionPage,
          meta: { title: '期权市场' },
        },
        {
          path: '/contract',
          element: ContractPage,
          meta: { title: '合约交易' },
        },
        {
          path: '/wallet',
          element: Assets,
          meta: { title: '钱包' },
        },
      ],
    },
    // 独立路由 - 全屏显示
    {
      path: '/assets/deposit',
      element: Deposit,
      meta: { title: '充值' },
    },
    {
      path: '/assets/withdraw',
      element: Withdraw,
      meta: { title: '提现' },
    },
    {
      path: '/assets/transfer',
      element: Transfer,
      meta: { title: '转账' },
    },
    {
      path: '/assets/bill',
      element: Bills,
      meta: { title: '账单' },
    },
    {
      path: '/invite',
      element: InviteFriends,
      meta: { title: '邀请好友' },
    },
    {
      path: '/loan',
      element: Loan,
      meta: { title: '借贷' },
    },
    {
      path: '/ieo',
      element: IEO,
      meta: { title: 'IEO' },
    },
    {
      path: '/invest',
      element: Invest,
      meta: { title: '投资' },
    },
    {
      path: '/invest-earnings',
      element: InvestEarnings,
      meta: { title: '投资收益' },
    },
    {
      path: '/more',
      element: More,
      meta: { title: '更多' },
    },
    {
      path: '/detail',
      elementFactory: () => <TradeDetailPage isDark={theme === 'dark'} />,
      meta: { title: '交易详情' },
    },
    // 个人中心相关页面
    {
      path: '/vip',
      elementFactory: () => <VIPPage theme={theme} />,
      meta: { title: 'VIP' },
    },
    {
      path: '/security',
      elementFactory: () => <SecurityPage theme={theme} />,
      meta: { title: '安全设置' },
    },
    {
      path: '/kyc',
      elementFactory: () => <KYCPage theme={theme} />,
      meta: { title: 'KYC认证' },
    },
    {
      path: '/kyc-l2',
      elementFactory: () => <KYCL2Page theme={theme} />,
      meta: { title: 'KYC L2认证' },
    },
    {
      path: '/language',
      elementFactory: () => <LanguagePage theme={theme} />,
      meta: { title: '语言设置' },
    },
    {
      path: '/avatar-settings',
      elementFactory: () => (
        <AvatarSettingsPage
          theme={theme}
          selectedAvatar={selectedAvatar}
          onAvatarChange={setSelectedAvatar}
          nickname={nickname}
          onNicknameChange={setNickname}
          showVIPBadge={showVIPBadge}
          onVIPBadgeChange={setShowVIPBadge}
        />
      ),
      meta: { title: '头像设置' },
    },
    {
      path: '/customer-service',
      elementFactory: () => <CustomerServicePage theme={theme} />,
      meta: { title: '客服' },
    },
    {
      path: '/notification',
      elementFactory: () => <NotificationPage theme={theme} />,
      meta: { title: '通知' },
    },
  ];
};

