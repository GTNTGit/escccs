import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { 
  InviteIcon,
  LoanIcon,
  IEOIcon,
  InvestIcon,
  MoreIcon
} from './QuickLinkIcons';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../contexts/ThemeContext';

interface QuickLinksProps {
}

export function QuickLinks({}: QuickLinksProps) {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const navigate = useNavigate();

  const links = [
    { icon: InviteIcon, labelKey: 'home.invite_friends', path: '/invite' },
    { icon: LoanIcon, labelKey: 'home.loan', path: '/loan' },
    { icon: IEOIcon, labelKey: 'home.ieo', path: '/ieo' },
    { icon: InvestIcon, labelKey: 'home.invest', path: '/invest' },
    { icon: MoreIcon, labelKey: 'home.more', path: '/more' },
  ];
  
  return (
    <View style={styles.container}>
      {/* Quick Action Grid - 5列 */}
      <View style={styles.grid}>
        {links.map((link, index) => {
          const IconComponent = link.icon;
          return (
            <TouchableOpacity
              key={index}
              style={styles.linkItem}
              onPress={() => navigate(link.path)}
              activeOpacity={0.6}
            >
              {/* Icon - 圆形边框，透明白底 */}
              <View 
                style={[
                  styles.iconContainer,
                  {
                    backgroundColor: colors.isDark ? 'rgba(255, 255, 255, 0.05)' : '#ffffff',
                    borderWidth: 1,
                    borderColor: colors.isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.08)',
                  }
                ]}
              >
                <IconComponent 
                  size={24}
                  primaryColor={colors.isDark ? '#ffffff' : '#1a1a1a'}
                  accentColor={colors.primary}
                />
              </View>
              
              {/* Label */}
              <Text style={[styles.label, { color: colors.text }]}>
                {t(link.labelKey)}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 12,
    paddingHorizontal: 16, // px-4 对应 16px，与 HomePage 统一
  },
  grid: {
    flexDirection: 'row',
    gap: 16,
    justifyContent: 'space-between',
  },
  linkItem: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    gap: 8,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  label: {
    fontSize: 12,
    textAlign: 'center',
  },
});