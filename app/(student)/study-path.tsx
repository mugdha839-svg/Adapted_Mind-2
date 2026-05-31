/**
 * Study Path Screen — Placeholder
 */
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ScreenWrapper } from '../../src/components/layout/ScreenWrapper';
import { EmptyState } from '../../src/components/ui';
import { useThemeStore } from '../../src/stores/useThemeStore';

export default function StudyPathScreen() {
  const { colors } = useThemeStore();
  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <Text style={[styles.title, { color: colors.textPrimary }]}>Study Path</Text>
        <EmptyState
          icon="🗺️"
          title="Your Learning Journey"
          subtitle="Complete quizzes so AI can build your personalized study roadmap."
        />
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 8 },
  title: { fontFamily: 'Poppins_700Bold', fontSize: 24, marginBottom: 16 },
});
