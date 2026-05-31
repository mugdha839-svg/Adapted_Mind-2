import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ScreenWrapper } from '../../src/components/layout/ScreenWrapper';
import { EmptyState } from '../../src/components/ui';
import { useThemeStore } from '../../src/stores/useThemeStore';

export default function TeacherLessonsScreen() {
  const { colors } = useThemeStore();
  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <Text style={[styles.title, { color: colors.textPrimary }]}>My Lessons</Text>
        <EmptyState
          icon="📝"
          title="Create Your First Lesson"
          subtitle="Add lessons for your students. Tag them with subjects and difficulty levels."
          actionLabel="Create Lesson"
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
