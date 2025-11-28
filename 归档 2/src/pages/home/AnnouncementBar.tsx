import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Bell, ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../contexts/ThemeContext';

interface AnnouncementBarProps {
}

export function AnnouncementBar({}: AnnouncementBarProps) {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const announcements = [
    t('announcement.announcement_1'),
    t('announcement.announcement_2'),
    t('announcement.announcement_3'),
    t('announcement.announcement_4'),
    t('announcement.announcement_5'),
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % announcements.length);
        setIsAnimating(false);
      }, 300);
    }, 4000); // 每4秒切换一次

    return () => clearInterval(interval);
  }, []);

  return (
    <View style={styles.container}>
      <TouchableOpacity 
        style={styles.button}
        activeOpacity={0.7}
      >
        {/* Bell Icon */}
        <Bell 
          size={16}
          style={{ color: colors.textSecondary, opacity: 0.6 }}
          strokeWidth={2}
        />
        
        {/* Announcement Text - Scrolling */}
        <View style={styles.textContainer}>
          <Text 
            style={[
              styles.text,
              {
                color: colors.textSecondary,
                transform: [{ translateX: isAnimating ? -100 : 0 }],
                opacity: isAnimating ? 0 : 1,
              }
            ]}
            numberOfLines={1}
          >
            {announcements[currentIndex]}
          </Text>
          
          {/* Next announcement (pre-load for smooth transition) */}
          <Text 
            style={[
              styles.text,
              {
                color: colors.textSecondary,
                transform: [{ translateX: isAnimating ? 0 : 100 }],
                opacity: isAnimating ? 1 : 0,
              }
            ]}
            numberOfLines={1}
          >
            {announcements[(currentIndex + 1) % announcements.length]}
          </Text>
        </View>

        {/* Right Arrow */}
        <ChevronRight 
          size={14}
          style={{ color: colors.textSecondary, opacity: 0.4 }}
          strokeWidth={2}
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16, // px-4 对应 16px，与 HomePage 统一
    paddingVertical: 8, // py-2 对应 8px
  },
  button: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: 'transparent',
  },
  textContainer: {
    flex: 1,
    overflow: 'hidden',
    height: 20,
    position: 'relative',
  },
  text: {
    fontSize: 12,
    position: 'absolute',
    left: 0,
    top: 0,
    width: '100%',
  },
});