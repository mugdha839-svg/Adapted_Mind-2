/**
 * Student Quiz Screen — Placeholder
 */
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ScreenWrapper } from '../../src/components/layout/ScreenWrapper';
import { EmptyState } from '../../src/components/ui';
import { useThemeStore } from '../../src/stores/useThemeStore';

export default function QuizScreen() {
  const { colors } = useThemeStore();

  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <Text style={[styles.title, { color: colors.textPrimary }]}>Quiz</Text>
        <EmptyState
          icon="🧠"
          title="AI-Powered Quizzes"
          subtitle="Select a subject and difficulty to generate personalized quiz questions powered by AI."
          actionLabel="Generate Quiz"
          onAction={() => {}}
        />
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 8 },
  title: { fontFamily: 'Poppins_700Bold', fontSize: 24, marginBottom: 16 },
});
