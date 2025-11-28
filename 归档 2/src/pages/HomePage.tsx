import React from 'react';
import { useNavigate } from 'react-router-dom';
import { View, ScrollView, StyleSheet } from 'react-native';
import { AssetCard } from './home/AssetCard';
import { QuickLinks } from './home/QuickLinks';
import { PromoCards } from './home/PromoCards';
import { AnnouncementBar } from './home/AnnouncementBar';
import { MarketList } from './home/MarketList';

interface HomePageProps {
}

export function HomePage({}: HomePageProps) {
  const navigate = useNavigate();

  return (
    <ScrollView 
      style={styles.scrollView}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <AssetCard />
      <QuickLinks />
      <PromoCards />
      <AnnouncementBar />
      <MarketList 
        onCoinClick={(coin) => {
          navigate('/detail', { state: { coin } });
        }}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  container: {
    paddingTop: 12, // pt-3 对应 12px
    // paddingBottom 由 MainLayout 统一处理，这里不需要
    gap: 0, // 移除组件之间的间距，由组件自己控制
  },
});

