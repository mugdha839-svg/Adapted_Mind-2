/**
 * Root Layout — App Entry Point
 *
 * Loads fonts, initializes Firebase Auth listener,
 * and handles role-based routing.
 */
import React, { useEffect } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { Slot, useRouter, useSegments } from 'expo-router';
import { useFonts } from 'expo-font';
import {
  Poppins_400Regular,
  Poppins_500Medium,
  Poppins_600SemiBold,
  Poppins_700Bold,
} from '@expo-google-fonts/poppins';
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
} from '@expo-google-fonts/inter';
import * as SplashScreen from 'expo-splash-screen';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import Toast from 'react-native-toast-message';

import { useAuthStore } from '../src/stores/useAuthStore';
import { useThemeStore } from '../src/stores/useThemeStore';
import { ErrorBoundary } from '../src/components/ErrorBoundary';

// NativeWind global styles loaded via metro.config.js

// Prevent splash screen from auto-hiding
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const router = useRouter();
  const segments = useSegments();
  const { user, firebaseUser, isAuthenticated, isLoading, initialize } = useAuthStore();
  const { colors, initialize: initTheme } = useThemeStore();

  // Load custom fonts
  const [fontsLoaded] = useFonts({
    Poppins_400Regular,
    Poppins_500Medium,
    Poppins_600SemiBold,
    Poppins_700Bold,
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  // Initialize Firebase Auth listener
  useEffect(() => {
    initTheme();
    const unsubscribe = initialize();
    return unsubscribe;
  }, []);

  // Hide splash when ready
  useEffect(() => {
    if (fontsLoaded && !isLoading) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, isLoading]);

  // Role-based routing guard
  useEffect(() => {
    if (isLoading || !fontsLoaded) return;

    const inAuthGroup = segments[0] === '(auth)';

    if (!isAuthenticated && !inAuthGroup) {
      // Not logged in → redirect to login
      router.replace('/(auth)/login');
    } else if (isAuthenticated && !user && !inAuthGroup) {
      // Logged in but no Firestore profile → needs role selection
      router.replace('/(auth)/role-select');
    } else if (isAuthenticated && user && inAuthGroup) {
      // Logged in with profile → redirect to their dashboard
      const role = user.role;
      router.replace(`/(${role})/dashboard` as any);
    }
  }, [isAuthenticated, user, isLoading, fontsLoaded, segments]);

  // Show loading while fonts load or auth initializes
  if (!fontsLoaded || isLoading) {
    return (
      <View style={[styles.loading, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ErrorBoundary>
        <Slot />
        <Toast />
      </ErrorBoundary>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
