/**
 * Student Profile Screen
 */
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { ScreenWrapper } from '../../src/components/layout/ScreenWrapper';
import { Card, Avatar, Badge, Button } from '../../src/components/ui';
import { useAuthStore } from '../../src/stores/useAuthStore';
import { useThemeStore } from '../../src/stores/useThemeStore';
import { BADGES } from '../../src/utils/constants';

export default function ProfileScreen() {
  const { user, logout } = useAuthStore();
  const { colors, isDark, toggleTheme } = useThemeStore();

  if (!user) return null;

  return (
    <ScreenWrapper>
      <View style={styles.container}>
        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <Avatar uri={user.avatar} name={user.name} size={80} />
          <Text style={[styles.name, { color: colors.textPrimary }]}>{user.name}</Text>
          <Text style={[styles.email, { color: colors.textMuted }]}>{user.email}</Text>
          <Badge label={user.role.toUpperCase()} variant="primary" style={{ marginTop: 8 }} />
        </View>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          <Card style={styles.statItem}>
            <Text style={[styles.statValue, { color: colors.textPrimary }]}>
              {user.streak}
            </Text>
            <Text style={[styles.statLabel, { color: colors.textMuted }]}>Streak</Text>
          </Card>
          <Card style={styles.statItem}>
            <Text style={[styles.statValue, { color: colors.textPrimary }]}>
              {user.totalPoints}
            </Text>
            <Text style={[styles.statLabel, { color: colors.textMuted }]}>XP</Text>
          </Card>
          <Card style={styles.statItem}>
            <Text style={[styles.statValue, { color: colors.textPrimary }]}>0</Text>
            <Text style={[styles.statLabel, { color: colors.textMuted }]}>Quizzes</Text>
          </Card>
          <Card style={styles.statItem}>
            <Text style={[styles.statValue, { color: colors.textPrimary }]}>
              {user.badges.length}
            </Text>
            <Text style={[styles.statLabel, { color: colors.textMuted }]}>Badges</Text>
          </Card>
        </View>

        {/* Badges */}
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
          Badges
        </Text>
        <Card>
          {user.badges.length > 0 ? (
            <View style={styles.badgeShelf}>
              {user.badges.map((badgeId) => {
                const badge = Object.values(BADGES).find((b) => b.id === badgeId);
                if (!badge) return null;
                return (
                  <View key={badgeId} style={styles.badgeItem}>
                    <Text style={styles.badgeIcon}>{badge.icon}</Text>
                    <Text style={[styles.badgeName, { color: colors.textSecondary }]}>
                      {badge.name}
                    </Text>
                  </View>
                );
              })}
            </View>
          ) : (
            <Text style={[styles.emptyBadges, { color: colors.textMuted }]}>
              Complete quizzes and maintain streaks to earn badges! 🏅
            </Text>
          )}
        </Card>

        {/* Settings */}
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
          Settings
        </Text>

        <TouchableOpacity onPress={toggleTheme}>
          <Card style={styles.settingRow}>
            <View style={styles.settingLeft}>
              <Ionicons
                name={isDark ? 'moon' : 'sunny'}
                size={22}
                color={colors.primary}
              />
              <Text style={[styles.settingText, { color: colors.textPrimary }]}>
                {isDark ? 'Dark Mode' : 'Light Mode'}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
          </Card>
        </TouchableOpacity>

        {/* Logout */}
        <Button
          title="Sign Out"
          onPress={logout}
          variant="ghost"
          style={{ marginTop: 24 }}
          textStyle={{ color: colors.error }}
        />
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: { paddingTop: 8, paddingBottom: 100 },
  profileHeader: { alignItems: 'center', marginBottom: 24, paddingTop: 16 },
  name: { fontFamily: 'Poppins_700Bold', fontSize: 22, marginTop: 12 },
  email: { fontFamily: 'Inter_400Regular', fontSize: 14, marginTop: 2 },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 24 },
  statItem: { width: '48%', alignItems: 'center', paddingVertical: 16 },
  statValue: { fontFamily: 'Poppins_700Bold', fontSize: 24 },
  statLabel: { fontFamily: 'Inter_400Regular', fontSize: 12, marginTop: 2 },
  sectionTitle: { fontFamily: 'Poppins_600SemiBold', fontSize: 18, marginBottom: 12, marginTop: 8 },
  badgeShelf: { flexDirection: 'row', flexWrap: 'wrap', gap: 16 },
  badgeItem: { alignItems: 'center', width: 70 },
  badgeIcon: { fontSize: 32, marginBottom: 4 },
  badgeName: { fontFamily: 'Inter_500Medium', fontSize: 11, textAlign: 'center' },
  emptyBadges: { fontFamily: 'Inter_400Regular', fontSize: 14, textAlign: 'center', paddingVertical: 12 },
  settingRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 4 },
  settingLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  settingText: { fontFamily: 'Inter_500Medium', fontSize: 15 },
});
