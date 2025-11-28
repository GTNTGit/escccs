import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search, QrCode, Headphones, Bell, User } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
import { isWeb } from '../../utils/platform';

interface TopBarProps {
  onProfileClick: () => void;
  selectedAvatar?: string;
  showVIPBadge?: boolean;
  theme?: 'dark' | 'light';
  onCustomerServiceClick?: () => void;
  onNotificationClick?: () => void;
}

export function TopBar({ onProfileClick, selectedAvatar, showVIPBadge, theme, onCustomerServiceClick, onNotificationClick }: TopBarProps) {
  const { colors } = useTheme();
  const themeColors = colors || {
    bg: '#ffffff',
    text: '#1a1a1a',
    textSecondary: '#6b7280',
    primary: '#22C55E',
    isDark: false,
  };
  // 预设头像列表
  const presetAvatars = [
    { id: 'avatar-1', emoji: '🦍', color: '#F59E0B' },
    { id: 'avatar-2', emoji: '🤖', color: '#3B82F6' },
    { id: 'avatar-3', emoji: '🐵', color: '#10B981' },
    { id: 'avatar-4', emoji: '🦁', color: '#6B7280' },
    { id: 'avatar-5', emoji: '🐼', color: '#EF4444' },
    { id: 'avatar-6', emoji: '🐉', color: '#06B6D4' },
    { id: 'avatar-7', emoji: '🦈', color: '#6B7280' },
    { id: 'avatar-8', emoji: '🌍', color: '#3B82F6' },
    { id: 'avatar-9', emoji: '🦅', color: '#1F2937' },
    { id: 'avatar-10', emoji: '🦊', color: '#F97316' },
    { id: 'avatar-11', emoji: '⚡', color: '#F59E0B' },
    { id: 'avatar-12', emoji: '🗡️', color: '#3B82F6' },
    { id: 'avatar-13', emoji: '🌙', color: '#34D399' },
    { id: 'avatar-14', emoji: '⚫', color: '#1F2937' },
    { id: 'avatar-15', emoji: '🌕', color: '#D1D5DB' },
    { id: 'avatar-16', emoji: '🐺', color: '#6B7280' },
    { id: 'avatar-17', emoji: '🦇', color: '#4C1D95' },
    { id: 'avatar-18', emoji: '💼', color: '#34D399' },
    { id: 'avatar-19', emoji: '🎩', color: '#F97316' },
    { id: 'avatar-20', emoji: '🎭', color: '#6B7280' },
  ];

  const currentAvatarData = presetAvatars.find(a => a.id === selectedAvatar) || presetAvatars[0];
  
  // 使用 SafeAreaView 处理安全区域（iOS 刘海屏等）
  const Container = isWeb ? View : SafeAreaView;
  const containerProps = isWeb ? {} : { edges: ['top'] as const };
  
  return (
    <Container 
      style={[
        styles.header,
        { backgroundColor: themeColors.bg },
        // Web 端使用 fixed，Native 端使用 absolute
        isWeb && { position: 'fixed' as any },
      ]}
      {...containerProps}
    >
      <View style={styles.container}>
        <View style={styles.content}>
          {/* Avatar - With VIP border support */}
          <TouchableOpacity 
            onPress={onProfileClick}
            activeOpacity={0.7}
            style={[
              styles.avatarButton,
              {
                backgroundColor: selectedAvatar ? currentAvatarData.color : themeColors.primary,
                borderWidth: 2,
                borderColor: showVIPBadge 
                  ? '#000000' 
                  : (theme === 'light' ? '#E5E7EB' : '#374151'),
                ...(showVIPBadge && {
                  shadowColor: '#FFD700',
                  shadowOffset: { width: 0, height: 0 },
                  shadowOpacity: 0.5,
                  shadowRadius: 12,
                  elevation: 8,
                }),
              }
            ]}
          >
            {selectedAvatar ? (
              <Text style={styles.emoji}>{currentAvatarData.emoji}</Text>
            ) : (
              <User size={16} color="#ffffff" strokeWidth={2} />
            )}
            {showVIPBadge && (
              <View style={styles.vipOutline} />
            )}
          </TouchableOpacity>

          {/* Search - Flat gray background */}
          <View style={styles.searchContainer}>
            <View style={styles.searchIconContainer}>
              <Search 
                size={16}
                style={{ color: themeColors.textSecondary, opacity: 0.5 }} 
                strokeWidth={2}
              />
            </View>
            
            <TextInput
              placeholder="BTC, ETH, USDT..."
              placeholderTextColor={themeColors.textSecondary}
              style={[
                styles.searchInput,
                {
                  backgroundColor: themeColors.isDark 
                    ? 'rgba(255, 255, 255, 0.06)' 
                    : 'rgba(0, 0, 0, 0.04)',
                  color: themeColors.text,
                }
              ]}
            />
          </View>

          {/* Icon Buttons - Flat transparent */}
          <View style={styles.iconButtonsContainer}>
            <TouchableOpacity 
              style={styles.iconButton}
              activeOpacity={0.7}
            >
              <QrCode 
                size={18}
                style={{ color: themeColors.textSecondary, opacity: 0.7 }} 
                strokeWidth={2}
              />
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.iconButton}
              activeOpacity={0.7}
              onPress={onCustomerServiceClick}
            >
              <Headphones 
                size={18}
                style={{ color: themeColors.textSecondary, opacity: 0.7 }} 
                strokeWidth={2}
              />
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.iconButton, styles.notificationButton]}
              activeOpacity={0.7}
              onPress={onNotificationClick}
            >
              <Bell 
                size={18}
                style={{ color: themeColors.textSecondary, opacity: 0.7 }} 
                strokeWidth={2}
              />
              
              {/* Notification dot - minimal */}
              <View 
                style={[
                  styles.notificationDot,
                  { backgroundColor: themeColors.primary }
                ]}
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Container>
  );
}

const styles = StyleSheet.create({
  header: {
    position: 'absolute', // Native 端使用 absolute，Web 端通过内联样式覆盖为 fixed
    top: 0,
    left: 0,
    right: 0,
    zIndex: 50,
  },
  container: {
    paddingHorizontal: 16, // px-4
    paddingVertical: 10, // py-2.5
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8, // gap-2
  },
  avatarButton: {
    width: 36, // w-9
    height: 36, // h-9
    borderRadius: 18, // rounded-full
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    position: 'relative',
  },
  emoji: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 16,
  },
  vipOutline: {
    position: 'absolute',
    top: -1,
    left: -1,
    right: -1,
    bottom: -1,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: '#FFD700',
    borderStyle: 'solid',
  },
  searchContainer: {
    flex: 1,
    position: 'relative',
  },
  searchIconContainer: {
    position: 'absolute',
    left: 12, // left-3
    top: '50%',
    transform: [{ translateY: -8 }], // -translate-y-1/2
    zIndex: 1,
  },
  searchInput: {
    width: '100%',
    height: 36, // h-9
    paddingLeft: 36, // pl-9
    paddingRight: 12, // pr-3
    borderRadius: 18, // rounded-full
    fontSize: 14, // text-sm
  },
  iconButtonsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4, // gap-1
  },
  iconButton: {
    width: 36, // w-9
    height: 36, // h-9
    borderRadius: 18, // rounded-full
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  notificationButton: {
    position: 'relative',
  },
  notificationDot: {
    position: 'absolute',
    top: 8, // top-2
    right: 8, // right-2
    width: 6, // w-1.5
    height: 6, // h-1.5
    borderRadius: 3, // rounded-full
  },
});