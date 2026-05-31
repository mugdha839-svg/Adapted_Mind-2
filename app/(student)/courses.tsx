/**
 * Student Courses Screen — Placeholder
 */
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ScreenWrapper } from '../../src/components/layout/ScreenWrapper';
import { EmptyState } from '../../src/components/ui';
import { useThemeStore } from '../../src/stores/useThemeStore';

export default function CoursesScreen() {
  const { colors } = useThemeStore();

  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <Text style={[styles.title, { color: colors.textPrimary }]}>Courses</Text>
        <EmptyState
          icon="📚"
          title="Courses Coming Soon"
          subtitle="Your teacher will add lessons here. Check back soon!"
        />
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 8 },
  title: { fontFamily: 'Poppins_700Bold', fontSize: 24, marginBottom: 16 },
});
