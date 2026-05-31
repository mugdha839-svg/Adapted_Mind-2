/**
 * Card Component — Design System
 *
 * Cards with 20px border radius, subtle shadow, and optional gradient.
 */
import React from 'react';
import { View, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import { useThemeStore } from '../../stores/useThemeStore';

interface CardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  elevated?: boolean;
  onPress?: () => void;
  testID?: string;
}

export function Card({ children, style, elevated = false, testID }: CardProps) {
  const { colors, isDark } = useThemeStore();

  return (
    <View
      testID={testID}
      style={[
        styles.card,
        {
          backgroundColor: elevated ? colors.surfaceElevated : colors.surface,
          shadowColor: isDark ? '#000' : '#7C5CFC',
          shadowOpacity: isDark ? 0.3 : 0.08,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    padding: 16,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 12,
    elevation: 4,
  },
});
