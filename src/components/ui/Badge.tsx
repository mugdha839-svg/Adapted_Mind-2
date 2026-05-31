/**
 * Badge Component — Design System
 */
import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { useThemeStore } from '../../stores/useThemeStore';

type BadgeVariant = 'primary' | 'success' | 'warning' | 'error' | 'muted';

interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  icon?: string;
  size?: 'sm' | 'md';
  style?: ViewStyle;
}

export function Badge({ label, variant = 'primary', icon, size = 'md', style }: BadgeProps) {
  const { colors } = useThemeStore();

  const variantColors: Record<BadgeVariant, { bg: string; text: string }> = {
    primary: { bg: `${colors.primary}20`, text: colors.primary },
    success: { bg: `${colors.success}20`, text: colors.success },
    warning: { bg: `${colors.warning}20`, text: colors.warning },
    error: { bg: `${colors.error}20`, text: colors.error },
    muted: { bg: `${colors.textMuted}15`, text: colors.textMuted },
  };

  const v = variantColors[variant];
  const isSmall = size === 'sm';

  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: v.bg,
          paddingHorizontal: isSmall ? 8 : 12,
          paddingVertical: isSmall ? 2 : 4,
        },
        style,
      ]}
    >
      {icon && <Text style={[styles.icon, { fontSize: isSmall ? 10 : 12 }]}>{icon}</Text>}
      <Text
        style={[
          styles.label,
          {
            color: v.text,
            fontSize: isSmall ? 11 : 13,
          },
        ]}
      >
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 100,
    alignSelf: 'flex-start',
  },
  icon: {
    marginRight: 4,
  },
  label: {
    fontFamily: 'Inter_600SemiBold',
  },
});
