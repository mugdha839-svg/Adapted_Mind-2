import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ScreenWrapper } from '../../src/components/layout/ScreenWrapper';
import { Card, Avatar, Badge, Button } from '../../src/components/ui';
import { useAuthStore } from '../../src/stores/useAuthStore';
import { useThemeStore } from '../../src/stores/useThemeStore';

export default function TeacherProfileScreen() {
  const { user, logout } = useAuthStore();
  const { colors, isDark, toggleTheme } = useThemeStore();
  if (!user) return null;

  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <View style={styles.header}>
          <Avatar uri={user.avatar} name={user.name} size={80} />
          <Text style={[styles.name, { color: colors.textPrimary }]}>{user.name}</Text>
          <Text style={[styles.email, { color: colors.textMuted }]}>{user.email}</Text>
          <Badge label="TEACHER" variant="primary" style={{ marginTop: 8 }} />
        </View>

        <TouchableOpacity onPress={toggleTheme}>
          <Card style={styles.settingRow}>
            <View style={styles.settingLeft}>
              <Ionicons name={isDark ? 'moon' : 'sunny'} size={22} color={colors.primary} />
              <Text style={[styles.settingText, { color: colors.textPrimary }]}>
                {isDark ? 'Dark Mode' : 'Light Mode'}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
          </Card>
        </TouchableOpacity>

        <Button title="Sign Out" onPress={logout} variant="ghost" style={{ marginTop: 24 }} textStyle={{ color: colors.error }} />
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: { paddingTop: 8, paddingBottom: 100 },
  header: { alignItems: 'center', marginBottom: 32, paddingTop: 16 },
  name: { fontFamily: 'Poppins_700Bold', fontSize: 22, marginTop: 12 },
  email: { fontFamily: 'Inter_400Regular', fontSize: 14, marginTop: 2 },
  settingRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 4 },
  settingLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  settingText: { fontFamily: 'Inter_500Medium', fontSize: 15 },
});
