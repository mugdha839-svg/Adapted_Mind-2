/**
 * Student Dashboard Screen
 *
 * Greeting, streak badge, XP, progress ring, recent scores, quick actions.
 */
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { ScreenWrapper } from '../../src/components/layout/ScreenWrapper';
import { Card, Badge, ProgressBar, Avatar } from '../../src/components/ui';
import { DashboardSkeleton } from '../../src/components/ui/Skeleton';
import { useAuthStore } from '../../src/stores/useAuthStore';
import { useThemeStore } from '../../src/stores/useThemeStore';
import { getGreeting } from '../../src/utils/formatters';

export default function StudentDashboard() {
  const { user } = useAuthStore();
  const { colors } = useThemeStore();
  const router = useRouter();

  if (!user) return <DashboardSkeleton />;

  const greeting = getGreeting();

  return (
    <ScreenWrapper>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Text style={[styles.greeting, { color: colors.textMuted }]}>
              {greeting} 👋
            </Text>
            <Text style={[styles.name, { color: colors.textPrimary }]}>
              {user.name}
            </Text>
          </View>
          <TouchableOpacity
            onPress={() => router.push('/(student)/profile' as any)}
          >
            <Avatar uri={user.avatar} name={user.name} size={48} />
          </TouchableOpacity>
        </View>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          <Card style={styles.statCard}>
            <Text style={styles.statIcon}>🔥</Text>
            <Text style={[styles.statValue, { color: colors.textPrimary }]}>
              {user.streak}
            </Text>
            <Text style={[styles.statLabel, { color: colors.textMuted }]}>
              Day Streak
            </Text>
          </Card>

          <Card style={styles.statCard}>
            <Text style={styles.statIcon}>⚡</Text>
            <Text style={[styles.statValue, { color: colors.textPrimary }]}>
              {user.totalPoints}
            </Text>
            <Text style={[styles.statLabel, { color: colors.textMuted }]}>
              XP Points
            </Text>
          </Card>

          <Card style={styles.statCard}>
            <Text style={styles.statIcon}>🏆</Text>
            <Text style={[styles.statValue, { color: colors.textPrimary }]}>
              {user.badges.length}
            </Text>
            <Text style={[styles.statLabel, { color: colors.textMuted }]}>
              Badges
            </Text>
          </Card>
        </View>

        {/* Quick Actions */}
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
          Quick Actions
        </Text>

        <View style={styles.actionsGrid}>
          <TouchableOpacity
            style={styles.actionItem}
            onPress={() => router.push('/(student)/quiz' as any)}
          >
            <Card style={[styles.actionCard, { backgroundColor: `${colors.primary}15` }]}>
              <Ionicons name="bulb" size={28} color={colors.primary} />
              <Text style={[styles.actionText, { color: colors.textPrimary }]}>
                Start Quiz
              </Text>
            </Card>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionItem}
            onPress={() => router.push('/(student)/courses' as any)}
          >
            <Card style={[styles.actionCard, { backgroundColor: `${colors.success}15` }]}>
              <Ionicons name="book" size={28} color={colors.success} />
              <Text style={[styles.actionText, { color: colors.textPrimary }]}>
                Lessons
              </Text>
            </Card>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionItem}
            onPress={() => router.push('/(student)/study-path' as any)}
          >
            <Card style={[styles.actionCard, { backgroundColor: `${colors.warning}15` }]}>
              <Ionicons name="map" size={28} color={colors.warning} />
              <Text style={[styles.actionText, { color: colors.textPrimary }]}>
                Study Path
              </Text>
            </Card>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionItem}
            onPress={() => router.push('/(student)/study-buddy' as any)}
          >
            <Card style={[styles.actionCard, { backgroundColor: `${colors.secondary}15` }]}>
              <Ionicons name="people" size={28} color={colors.secondary} />
              <Text style={[styles.actionText, { color: colors.textPrimary }]}>
                Study Buddy
              </Text>
            </Card>
          </TouchableOpacity>
        </View>

        {/* Subjects Progress */}
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
          Your Subjects
        </Text>

        {user.subjects.length > 0 ? (
          user.subjects.map((subject, index) => (
            <Card key={subject} style={styles.subjectCard}>
              <View style={styles.subjectHeader}>
                <Text style={[styles.subjectName, { color: colors.textPrimary }]}>
                  {subject}
                </Text>
                <Badge label="In Progress" variant="primary" size="sm" />
              </View>
              <ProgressBar progress={0} style={{ marginTop: 12 }} />
              <Text style={[styles.progressText, { color: colors.textMuted }]}>
                0% mastery
              </Text>
            </Card>
          ))
        ) : (
          <Card>
            <Text style={[styles.emptyText, { color: colors.textMuted }]}>
              No subjects selected yet. Update your profile to get started!
            </Text>
          </Card>
        )}

        {/* Recent Activity Placeholder */}
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
          Recent Activity
        </Text>
        <Card>
          <View style={styles.emptyActivity}>
            <Text style={styles.emptyActivityIcon}>📊</Text>
            <Text style={[styles.emptyActivityTitle, { color: colors.textSecondary }]}>
              No activity yet
            </Text>
            <Text style={[styles.emptyActivitySubtitle, { color: colors.textMuted }]}>
              Complete your first quiz to see your progress here
            </Text>
          </View>
        </Card>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 8,
    paddingBottom: 100,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  headerLeft: {
    flex: 1,
  },
  greeting: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
  },
  name: {
    fontFamily: 'Poppins_700Bold',
    fontSize: 24,
    marginTop: 2,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 28,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    padding: 14,
  },
  statIcon: {
    fontSize: 24,
    marginBottom: 6,
  },
  statValue: {
    fontFamily: 'Poppins_700Bold',
    fontSize: 22,
  },
  statLabel: {
    fontFamily: 'Inter_400Regular',
    fontSize: 11,
    marginTop: 2,
  },
  sectionTitle: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: 18,
    marginBottom: 12,
    marginTop: 4,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 28,
  },
  actionItem: {
    width: '48%',
  },
  actionCard: {
    alignItems: 'center',
    paddingVertical: 20,
    gap: 8,
  },
  actionText: {
    fontFamily: 'Inter_500Medium',
    fontSize: 13,
  },
  subjectCard: {
    marginBottom: 12,
  },
  subjectHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  subjectName: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: 16,
  },
  progressText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    marginTop: 6,
  },
  emptyText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    textAlign: 'center',
    paddingVertical: 8,
  },
  emptyActivity: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  emptyActivityIcon: {
    fontSize: 40,
    marginBottom: 12,
  },
  emptyActivityTitle: {
    fontFamily: 'Inter_500Medium',
    fontSize: 15,
    marginBottom: 4,
  },
  emptyActivitySubtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    textAlign: 'center',
  },
});
