/**
 * Study Buddy Screen — Placeholder
 */
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ScreenWrapper } from '../../src/components/layout/ScreenWrapper';
import { EmptyState } from '../../src/components/ui';
import { useThemeStore } from '../../src/stores/useThemeStore';

export default function StudyBuddyScreen() {
  const { colors } = useThemeStore();
  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <Text style={[styles.title, { color: colors.textPrimary }]}>Study Buddy</Text>
        <EmptyState
          icon="🤝"
          title="Find Your Study Partner"
          subtitle="Set up your study interests profile to get matched with compatible study partners."
          actionLabel="Set Up Profile"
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
