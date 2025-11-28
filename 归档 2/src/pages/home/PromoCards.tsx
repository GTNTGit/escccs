import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { TrendingUp, Gift, Zap, DollarSign, ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../contexts/ThemeContext';
import { SimpleLineChart } from './SimpleLineChart';
import LinearGradient from 'react-native-linear-gradient';

interface PromoCardsProps {
}

// 币种涨跌数据
const coinTrends = [
  {
    symbol: 'BTC',
    name: 'Bitcoin',
    price: '43,256.80',
    change: '+2.48%',
    change24h: '+1,034.20',
    isUp: true,
    sparkline: [35, 38, 36, 40, 38, 42, 40, 45, 43, 48, 46, 50],
    color: '#22c55e', // 绿色（涨）
  },
  {
    symbol: 'ETH',
    name: 'Ethereum',
    price: '2,284.50',
    change: '+3.82%',
    change24h: '+84.20',
    isUp: true,
    sparkline: [30, 32, 35, 33, 38, 36, 40, 42, 45, 43, 48, 50],
    color: '#22c55e', // 绿色（涨）
  },
  {
    symbol: 'BNB',
    name: 'BNB',
    price: '312.45',
    change: '-1.23%',
    change24h: '-3.89',
    isUp: false,
    sparkline: [50, 48, 45, 43, 40, 42, 38, 36, 35, 33, 32, 30],
    color: '#ef4444', // 红色（跌）
  },
  {
    symbol: 'SOL',
    name: 'Solana',
    price: '98.76',
    change: '+5.67%',
    change24h: '+5.30',
    isUp: true,
    sparkline: [28, 30, 35, 32, 38, 40, 42, 45, 48, 46, 50, 52],
    color: '#22c55e', // 绿色（涨）
  },
];

// 解析渐变字符串为颜色数组
const parseGradient = (gradientStr: string): string[] => {
  const matches = gradientStr.match(/#[0-9a-fA-F]{6}/g);
  return matches || ['#667eea', '#764ba2'];
};

export function PromoCards({}: PromoCardsProps) {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [coinIndex, setCoinIndex] = useState(0);

  // 轮播卡片数据 - 真实运营内容（纯扁平化）
  const carouselItems = [
    {
      title: t('promo.new_user_bonus'),
      subtitle: t('promo.register_bonus'),
      description: t('promo.kyc_description'),
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      gradientColors: ['#667eea', '#764ba2'],
      icon: Gift,
      tag: t('promo.limited_time'),
      tagColor: '#f59e0b',
      decorativeIcon: '🎁',
    },
    {
      title: t('promo.contract_contest'),
      subtitle: t('promo.contest_prize'),
      description: t('promo.contest_description'),
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      gradientColors: ['#f093fb', '#f5576c'],
      icon: TrendingUp,
      tag: t('promo.hot'),
      tagColor: '#ef4444',
      decorativeIcon: '📈',
    },
    {
      title: t('promo.zero_fee_swap'),
      subtitle: t('promo.swap_subtitle'),
      description: t('promo.swap_description'),
      gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
      gradientColors: ['#fa709a', '#fee140'],
      icon: Zap,
      tag: t('promo.zero_fee'),
      tagColor: '#f59e0b',
      decorativeIcon: '⚡',
    },
    {
      title: t('promo.fixed_deposit'),
      subtitle: t('promo.apr'),
      description: t('promo.deposit_description'),
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      gradientColors: ['#4facfe', '#00f2fe'],
      icon: DollarSign,
      tag: t('promo.stable'),
      tagColor: '#22c55e',
      decorativeIcon: '💰',
    },
  ];

  // 自动轮播 - 推广卡片
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % carouselItems.length);
    }, 5000); // 每5秒切换

    return () => clearInterval(interval);
  }, []);

  // 自动轮播 - 币种卡片
  useEffect(() => {
    const interval = setInterval(() => {
      setCoinIndex((prev) => (prev + 1) % coinTrends.length);
    }, 5000); // 改成每5秒切换，与左侧卡片同步

    return () => clearInterval(interval);
  }, []);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + carouselItems.length) % carouselItems.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % carouselItems.length);
  };

  // 生成 SVG 路径
  const generateSparkline = (data: number[], color: string, index: number) => {
    const width = 160;
    const height = 70;
    const padding = 8;
    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min || 1;
    
    const points = data.map((value, i) => {
      const x = (i / (data.length - 1)) * width;
      const y = padding + ((max - value) / range) * (height - padding * 2);
      return { x, y };
    });
    
    const linePath = points.reduce((acc, point, i) => {
      return i === 0 ? `M ${point.x} ${point.y}` : `${acc} L ${point.x} ${point.y}`;
    }, '');
    
    const areaPath = `${linePath} L ${width} ${height - padding} L 0 ${height - padding} Z`;
    const lastPoint = points[points.length - 1];
    
    return { linePath, areaPath, lastPoint };
  };

  const sparkline = generateSparkline(coinTrends[coinIndex].sparkline, coinTrends[coinIndex].color, coinIndex);

  return (
    <View style={styles.container}>
      <View style={styles.grid}>
        {/* 左侧：轮播图卡片 */}
        <View style={styles.leftCard}>
          <LinearGradient
            colors={carouselItems[currentIndex].gradientColors}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[
              styles.carouselCard,
              {
                borderWidth: 1,
                borderColor: colors.border,
              }
            ]}
          >
            {/* 扁平化装饰元素 */}
            <View style={styles.decorations}>
              {/* 大圆圈装饰 */}
              <View style={styles.largeCircle} />
              {/* 小圆圈装饰 */}
              <View style={styles.smallCircle} />
              {/* 大emoji装饰 */}
              <Text style={styles.emoji}>
                {carouselItems[currentIndex].decorativeIcon}
              </Text>
            </View>

            {/* 内容区域 */}
            <View style={styles.carouselContent}>
              {/* 顶部：标签 */}
              <View style={styles.carouselHeader}>
                <View
                  style={[
                    styles.tag,
                    { backgroundColor: carouselItems[currentIndex].tagColor }
                  ]}
                >
                  <Text style={styles.tagText}>
                    {carouselItems[currentIndex].tag}
                  </Text>
                </View>
                
                {/* 图标 */}
                <View style={styles.iconWrapper}>
                  {(() => {
                    const IconComponent = carouselItems[currentIndex].icon;
                    return <IconComponent size={20} color="#fff" strokeWidth={2.5} />;
                  })()}
                </View>
              </View>

              {/* 中间：文字内容 */}
              <View style={styles.carouselText}>
                <Text style={styles.carouselTitle}>
                  {carouselItems[currentIndex].title}
                </Text>
                <Text style={styles.carouselSubtitle}>
                  {carouselItems[currentIndex].subtitle}
                </Text>
                <Text style={styles.carouselDescription}>
                  {carouselItems[currentIndex].description}
                </Text>
              </View>

              {/* 底部：指示器 */}
              <View style={styles.indicators}>
                {carouselItems.map((_, index) => (
                  <TouchableOpacity
                    key={index}
                    onPress={() => setCurrentIndex(index)}
                    style={[
                      styles.indicator,
                      currentIndex === index && styles.indicatorActive
                    ]}
                  />
                ))}
              </View>
            </View>
          </LinearGradient>
        </View>

        {/* 右侧：两个卡片 */}
        <View style={styles.rightCards}>
          {/* 币种涨跌势图轮播卡片 - 透底色 */}
          <View 
            style={[
              styles.coinCard,
              {
                backgroundColor: colors.isDark ? 'rgba(255, 255, 255, 0.03)' : '#ffffff',
                borderWidth: 1,
                borderColor: colors.border,
              }
            ]}
          >
            {/* 内容区域 */}
            <View style={styles.coinContent}>
              {/* 顶部行：币种 + 涨跌幅 */}
              <View style={styles.coinHeader}>
                <View style={styles.coinInfo}>
                  {/* 币种符号 */}
                  <View 
                    style={[
                      styles.coinSymbol,
                      { backgroundColor: `${coinTrends[coinIndex].color}20` }
                    ]}
                  >
                    <Text style={[styles.coinSymbolText, { color: coinTrends[coinIndex].color }]}>
                      {coinTrends[coinIndex].symbol === 'BTC' && '₿'}
                      {coinTrends[coinIndex].symbol === 'ETH' && '◆'}
                      {coinTrends[coinIndex].symbol === 'BNB' && '◆'}
                      {coinTrends[coinIndex].symbol === 'SOL' && '◎'}
                    </Text>
                  </View>
                  <View style={styles.coinText}>
                    <Text style={[styles.coinSymbolLabel, { color: colors.text }]}>
                      {coinTrends[coinIndex].symbol}
                    </Text>
                    <Text style={[styles.coinName, { color: colors.textSecondary }]}>
                      {coinTrends[coinIndex].name}
                    </Text>
                  </View>
                </View>
                
                {/* 涨跌幅标签 */}
                <View 
                  style={[
                    styles.changeTag,
                    {
                      backgroundColor: coinTrends[coinIndex].isUp 
                        ? 'rgba(34, 197, 94, 0.1)' 
                        : 'rgba(239, 68, 68, 0.1)',
                    }
                  ]}
                >
                  <Text style={[styles.changeText, { color: coinTrends[coinIndex].color }]}>
                    {coinTrends[coinIndex].change}
                  </Text>
                </View>
              </View>

              {/* 中间：走势图 - 占满剩余空间 */}
              <View style={styles.chartContainer}>
                <SimpleLineChart
                  data={coinTrends[coinIndex].sparkline}
                  color={coinTrends[coinIndex].color}
                  width={160}
                  height={70}
                  showArea={true}
                  showDot={true}
                />
              </View>
            </View>
          </View>

          {/* 邀请好友卡片 - 透底色 */}
          <TouchableOpacity 
            style={[
              styles.inviteCard,
              {
                backgroundColor: colors.isDark ? 'rgba(255, 255, 255, 0.03)' : '#ffffff',
                borderWidth: 1,
                borderColor: colors.border,
              }
            ]}
            activeOpacity={0.8}
          >
            <View style={styles.inviteContent}>
              <View style={styles.inviteText}>
                <Text style={[styles.inviteTitle, { color: colors.text }]}>
                  {t('promo.invite_friends')}
                </Text>
                <Text style={[styles.inviteSubtitle, { color: colors.textSecondary, opacity: 0.6 }]}>
                  {t('promo.invite_friends')}
                </Text>
              </View>
              
              {/* 右侧箭头 */}
              <ChevronRight 
                size={24} 
                style={{ color: colors.textSecondary, opacity: 0.4 }}
                strokeWidth={2}
              />
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16, // px-4 对应 16px，与 HomePage 统一
    paddingVertical: 12,
  },
  grid: {
    flexDirection: 'row',
    gap: 12,
  },
  leftCard: {
    flex: 1,
    position: 'relative',
    height: 191,
  },
  carouselCard: {
    borderRadius: 16,
    overflow: 'hidden',
    width: '100%',
    height: '100%',
    position: 'relative',
  },
  decorations: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    overflow: 'hidden',
  },
  largeCircle: {
    position: 'absolute',
    right: -32,
    top: -32,
    width: 128,
    height: 128,
    borderRadius: 64,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  smallCircle: {
    position: 'absolute',
    left: -16,
    bottom: -16,
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },
  emoji: {
    position: 'absolute',
    right: 8,
    bottom: 8,
    fontSize: 48,
    opacity: 0.2,
    transform: [{ rotate: '-15deg' }],
  },
  carouselContent: {
    position: 'relative',
    zIndex: 10,
    padding: 16,
    height: '100%',
    justifyContent: 'space-between',
  },
  carouselHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  tag: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 9999,
  },
  tagText: {
    fontSize: 10,
    fontWeight: '500',
    color: '#fff',
  },
  iconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  carouselText: {
    flex: 1,
    justifyContent: 'center',
  },
  carouselTitle: {
    fontSize: 16,
    marginBottom: 6,
    color: '#fff',
    fontWeight: '600',
  },
  carouselSubtitle: {
    fontSize: 18,
    marginBottom: 4,
    color: '#fff',
    fontWeight: '700',
  },
  carouselDescription: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  indicators: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  indicator: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
  },
  indicatorActive: {
    width: 20,
    backgroundColor: '#ffffff',
  },
  rightCards: {
    flex: 1,
    flexDirection: 'column',
    gap: 12,
  },
  coinCard: {
    borderRadius: 16,
    overflow: 'hidden',
    flexDirection: 'column',
    height: 141,
  },
  coinContent: {
    position: 'relative',
    zIndex: 10,
    flexDirection: 'column',
    height: '100%',
    padding: 12,
  },
  coinHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  coinInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  coinSymbol: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  coinSymbolText: {
    fontSize: 14,
    fontWeight: '700',
  },
  coinText: {
    alignItems: 'flex-start',
  },
  coinSymbolLabel: {
    fontWeight: '700',
    fontSize: 13,
    lineHeight: 15.6,
  },
  coinName: {
    fontSize: 9,
    lineHeight: 10.8,
  },
  changeTag: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  changeText: {
    fontSize: 10,
    fontWeight: '700',
  },
  chartContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  inviteCard: {
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 47,
  },
  inviteContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },
  inviteText: {
    alignItems: 'flex-start',
  },
  inviteTitle: {
    fontSize: 20,
    marginBottom: 2,
    fontWeight: '700',
  },
  inviteSubtitle: {
    fontSize: 12,
  },
});
