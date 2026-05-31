/**
 * Role Selection Screen
 *
 * After signup, user selects their role and subjects.
 */
import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import Toast from 'react-native-toast-message';
import { Ionicons } from '@expo/vector-icons';

import { ScreenWrapper } from '../../src/components/layout/ScreenWrapper';
import { Button, Card, Badge } from '../../src/components/ui';
import { useAuthStore } from '../../src/stores/useAuthStore';
import { useThemeStore } from '../../src/stores/useThemeStore';
import { DEFAULT_SUBJECTS } from '../../src/utils/constants';
import { UserRole } from '../../src/types/user.types';

interface RoleOption {
  role: UserRole;
  title: string;
  description: string;
  icon: string;
}

const ROLE_OPTIONS: RoleOption[] = [
  {
    role: 'student',
    title: 'Student',
    description: 'Take quizzes, track progress, and learn with AI',
    icon: '🎓',
  },
  {
    role: 'teacher',
    title: 'Teacher',
    description: 'Create lessons, view analytics, and manage students',
    icon: '👨‍🏫',
  },
  {
    role: 'admin',
    title: 'Admin',
    description: 'Manage users, subjects, and system configuration',
    icon: '⚙️',
  },
];

export default function RoleSelectScreen() {
  const router = useRouter();
  const { setRole, isLoading } = useAuthStore();
  const { colors } = useThemeStore();
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([]);

  const toggleSubject = (subject: string) => {
    setSelectedSubjects((prev) =>
      prev.includes(subject)
        ? prev.filter((s) => s !== subject)
        : [...prev, subject]
    );
  };

  const handleContinue = async () => {
    if (!selectedRole) {
      Toast.show({ type: 'error', text1: 'Please select a role' });
      return;
    }
    if (selectedSubjects.length === 0) {
      Toast.show({ type: 'error', text1: 'Please select at least one subject' });
      return;
    }

    try {
      await setRole(selectedRole, selectedSubjects);
      router.replace(`/(${selectedRole})/dashboard` as any);
    } catch (err) {
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: err instanceof Error ? err.message : 'Please try again',
      });
    }
  };

  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <Text style={[styles.title, { color: colors.textPrimary }]}>
          Choose Your Role
        </Text>
        <Text style={[styles.subtitle, { color: colors.textMuted }]}>
          This helps us personalize your experience
        </Text>

        {/* Role Cards */}
        <View style={styles.roles}>
          {ROLE_OPTIONS.map((option) => (
            <TouchableOpacity
              key={option.role}
              onPress={() => setSelectedRole(option.role)}
              activeOpacity={0.8}
            >
              <Card
                style={[
                  styles.roleCard,
                  selectedRole === option.role && {
                    borderWidth: 2,
                    borderColor: colors.primary,
                  },
                ]}
              >
                <View style={styles.roleRow}>
                  <Text style={styles.roleIcon}>{option.icon}</Text>
                  <View style={styles.roleTextContainer}>
                    <Text style={[styles.roleTitle, { color: colors.textPrimary }]}>
                      {option.title}
                    </Text>
                    <Text style={[styles.roleDesc, { color: colors.textMuted }]}>
                      {option.description}
                    </Text>
                  </View>
                  {selectedRole === option.role && (
                    <Ionicons name="checkmark-circle" size={24} color={colors.primary} />
                  )}
                </View>
              </Card>
            </TouchableOpacity>
          ))}
        </View>

        {/* Subject Selection */}
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
          Select Your Subjects
        </Text>
        <Text style={[styles.sectionSubtitle, { color: colors.textMuted }]}>
          Choose subjects you're interested in
        </Text>

        <View style={styles.subjects}>
          {DEFAULT_SUBJECTS.map((subject) => {
            const isSelected = selectedSubjects.includes(subject);
            return (
              <TouchableOpacity
                key={subject}
                onPress={() => toggleSubject(subject)}
                activeOpacity={0.7}
              >
                <View
                  style={[
                    styles.subjectChip,
                    {
                      backgroundColor: isSelected ? `${colors.primary}20` : colors.surface,
                      borderColor: isSelected ? colors.primary : colors.border,
                      borderWidth: 1,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.subjectText,
                      {
                        color: isSelected ? colors.primary : colors.textSecondary,
                      },
                    ]}
                  >
                    {subject}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Continue Button */}
        <Button
          testID="role-continue"
          title="Continue"
          onPress={handleContinue}
          loading={isLoading}
          disabled={!selectedRole || selectedSubjects.length === 0}
          style={{ marginTop: 24 }}
        />
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
    paddingBottom: 20,
  },
  title: {
    fontFamily: 'Poppins_700Bold',
    fontSize: 28,
  },
  subtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    marginTop: 4,
    marginBottom: 24,
  },
  roles: {
    gap: 12,
    marginBottom: 32,
  },
  roleCard: {
    padding: 16,
  },
  roleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  roleIcon: {
    fontSize: 32,
    marginRight: 16,
  },
  roleTextContainer: {
    flex: 1,
  },
  roleTitle: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: 18,
  },
  roleDesc: {
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    marginTop: 2,
  },
  sectionTitle: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: 18,
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    marginBottom: 16,
  },
  subjects: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  subjectChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 100,
  },
  subjectText: {
    fontFamily: 'Inter_500Medium',
    fontSize: 13,
  },
});
