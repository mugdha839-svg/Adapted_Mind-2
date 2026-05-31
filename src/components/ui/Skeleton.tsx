/**
 * Skeleton Shimmer Component — Design System
 *
 * Animated grey shimmer loading placeholder.
 * Use instead of spinners for all loading states.
 */
import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet, ViewStyle } from 'react-native';
import { useThemeStore } from '../../stores/useThemeStore';
import { ANIMATION } from '../../utils/constants';

interface SkeletonProps {
  width?: number | `${number}%`;
  height?: number;
  borderRadius?: number;
  style?: ViewStyle;
}

export function Skeleton({
  width = '100%',
  height = 16,
  borderRadius = 8,
  style,
}: SkeletonProps) {
  const { colors } = useThemeStore();
  const shimmerAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(shimmerAnim, {
          toValue: 1,
          duration: ANIMATION.SHIMMER_DURATION,
          useNativeDriver: true,
        }),
        Animated.timing(shimmerAnim, {
          toValue: 0,
          duration: ANIMATION.SHIMMER_DURATION,
          useNativeDriver: true,
        }),
      ])
    );
    animation.start();
    return () => animation.stop();
  }, [shimmerAnim]);

  const opacity = shimmerAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.3, 0.7],
  });

  return (
    <Animated.View
      style={[
        styles.skeleton,
        {
          width,
          height,
          borderRadius,
          backgroundColor: colors.shimmerBase,
          opacity,
        },
        style,
      ]}
    />
  );
}

/**
 * Preset skeleton layouts for common screens.
 */
export function CardSkeleton() {
  return (
    <View style={styles.cardSkeleton}>
      <Skeleton height={20} width="60%" style={{ marginBottom: 12 }} />
      <Skeleton height={14} width="100%" style={{ marginBottom: 8 }} />
      <Skeleton height={14} width="80%" style={{ marginBottom: 16 }} />
      <Skeleton height={6} width="100%" borderRadius={3} />
    </View>
  );
}

export function ListSkeleton({ count = 3 }: { count?: number }) {
  return (
    <View>
      {Array.from({ length: count }).map((_, i) => (
        <View key={i} style={styles.listItem}>
          <Skeleton width={48} height={48} borderRadius={24} />
          <View style={styles.listContent}>
            <Skeleton height={16} width="70%" style={{ marginBottom: 8 }} />
            <Skeleton height={12} width="50%" />
          </View>
        </View>
      ))}
    </View>
  );
}

export function DashboardSkeleton() {
  return (
    <View style={styles.dashboard}>
      <Skeleton height={24} width="50%" style={{ marginBottom: 8 }} />
      <Skeleton height={14} width="30%" style={{ marginBottom: 24 }} />
      <View style={styles.statsRow}>
        <Skeleton height={80} width="48%" borderRadius={20} />
        <Skeleton height={80} width="48%" borderRadius={20} />
      </View>
      <Skeleton height={200} width="100%" borderRadius={20} style={{ marginTop: 16 }} />
      <CardSkeleton />
      <CardSkeleton />
    </View>
  );
}

const styles = StyleSheet.create({
  skeleton: {
    overflow: 'hidden',
  },
  cardSkeleton: {
    padding: 16,
    marginBottom: 16,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  listContent: {
    flex: 1,
    marginLeft: 12,
  },
  dashboard: {
    padding: 20,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});
