/**
 * Teacher Dashboard Screen
 */
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ScreenWrapper } from '../../src/components/layout/ScreenWrapper';
import { Card, Avatar, Badge } from '../../src/components/ui';
import { useAuthStore } from '../../src/stores/useAuthStore';
import { useThemeStore } from '../../src/stores/useThemeStore';
import { getGreeting } from '../../src/utils/formatters';

export default function TeacherDashboard() {
  const { user } = useAuthStore();
  const { colors } = useThemeStore();
  if (!user) return null;

  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <View style={styles.header}>
          <View>
            <Text style={[styles.greeting, { color: colors.textMuted }]}>
              {getGreeting()} 👋
            </Text>
            <Text style={[styles.name, { color: colors.textPrimary }]}>{user.name}</Text>
            <Badge label="TEACHER" variant="primary" size="sm" style={{ marginTop: 4 }} />
          </View>
          <Avatar uri={user.avatar} name={user.name} size={48} />
        </View>

        <View style={styles.statsRow}>
          <Card style={styles.statCard}>
            <Text style={styles.statIcon}>📚</Text>
            <Text style={[styles.statValue, { color: colors.textPrimary }]}>0</Text>
            <Text style={[styles.statLabel, { color: colors.textMuted }]}>Lessons</Text>
          </Card>
          <Card style={styles.statCard}>
            <Text style={styles.statIcon}>👥</Text>
            <Text style={[styles.statValue, { color: colors.textPrimary }]}>0</Text>
            <Text style={[styles.statLabel, { color: colors.textMuted }]}>Students</Text>
          </Card>
          <Card style={styles.statCard}>
            <Text style={styles.statIcon}>📊</Text>
            <Text style={[styles.statValue, { color: colors.textPrimary }]}>-</Text>
            <Text style={[styles.statLabel, { color: colors.textMuted }]}>Avg Score</Text>
          </Card>
        </View>

        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
          Recent Activity
        </Text>
        <Card>
          <Text style={[styles.emptyText, { color: colors.textMuted }]}>
            Create your first lesson to get started! 📝
          </Text>
        </Card>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: { paddingTop: 8, paddingBottom: 100 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 },
  greeting: { fontFamily: 'Inter_400Regular', fontSize: 14 },
  name: { fontFamily: 'Poppins_700Bold', fontSize: 24, marginTop: 2 },
  statsRow: { flexDirection: 'row', gap: 10, marginBottom: 24 },
  statCard: { flex: 1, alignItems: 'center', padding: 14 },
  statIcon: { fontSize: 24, marginBottom: 6 },
  statValue: { fontFamily: 'Poppins_700Bold', fontSize: 22 },
  statLabel: { fontFamily: 'Inter_400Regular', fontSize: 11, marginTop: 2 },
  sectionTitle: { fontFamily: 'Poppins_600SemiBold', fontSize: 18, marginBottom: 12 },
  emptyText: { fontFamily: 'Inter_400Regular', fontSize: 14, textAlign: 'center', paddingVertical: 20 },
});
