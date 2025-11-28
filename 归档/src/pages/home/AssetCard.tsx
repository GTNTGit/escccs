import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Eye, EyeOff } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../contexts/ThemeContext';

interface AssetCardProps {
}

export function AssetCard({}: AssetCardProps) {
  const theme = useTheme();
  const colors = theme.colors!; // useTheme 总是返回 colors
  const { t } = useTranslation();
  const [hideBalance, setHideBalance] = useState(false);

  return (
    <View style={[styles.container, { backgroundColor: 'transparent' }]}>
      <View style={styles.content}>
        {/* Left: Balance Info */}
        <View style={styles.leftSection}>
          <View style={styles.row}>
            <Text style={[styles.label, { color: colors.textSecondary }]}>
              {t('asset_card.net_worth')}
            </Text>
            <TouchableOpacity 
              onPress={() => setHideBalance(!hideBalance)}
              activeOpacity={0.7}
            >
              {hideBalance ? (
                <EyeOff size={14} style={{ color: colors.textSecondary, opacity: 0.6 }} />
              ) : (
                <Eye size={14} style={{ color: colors.textSecondary, opacity: 0.6 }} />
              )}
            </TouchableOpacity>
          </View>
          <View style={styles.balanceRow}>
            <Text style={[styles.balance, { color: colors.text }]}>
              {hideBalance ? '****' : '100,000.00'}
            </Text>
          </View>
          <View style={styles.profitRow}>
            <Text style={[styles.profit, { color: colors.success }]}>
              {t('asset_card.today_profit')} {hideBalance ? '****' : '+$0.00'}
            </Text>
            {!hideBalance && (
              <Text style={[styles.profit, { color: colors.success }]}>
                (+0.00%)
              </Text>
            )}
          </View>
        </View>

        {/* Right: Add Funds Button */}
        <TouchableOpacity 
          style={[styles.button, { backgroundColor: colors.primary }]}
          activeOpacity={0.95}
        >
          <Text style={styles.buttonText}>{t('asset_card.add_funds')}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16, // px-4 对应 16px，与 HomePage 统一
    paddingVertical: 16,
    position: 'relative',
    overflow: 'hidden',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
    position: 'relative',
    zIndex: 10,
  },
  leftSection: {
    flex: 1,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  label: {
    fontSize: 12,
  },
  balanceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 8,
    marginBottom: 4,
  },
  balance: {
    fontSize: 24,
    fontWeight: '600',
  },
  profitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  profit: {
    fontSize: 12,
  },
  button: {
    paddingHorizontal: 20,
    height: 36,
    borderRadius: 9999,
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
  },
  buttonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#fff',
  },
});