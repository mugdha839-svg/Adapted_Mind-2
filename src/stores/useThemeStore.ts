/**
 * Theme Store — Zustand
 *
 * Manages dark/light mode toggle with system default detection.
 */
import { create } from 'zustand';
import { Appearance, ColorSchemeName } from 'react-native';
import { Colors, ThemeColors, ColorScheme } from '../utils/colors';

interface ThemeStore {
  colorScheme: ColorScheme;
  colors: ThemeColors;
  isDark: boolean;

  toggleTheme: () => void;
  setTheme: (scheme: ColorScheme) => void;
  initialize: () => void;
}

function getThemeForScheme(scheme: ColorScheme) {
  return {
    colorScheme: scheme,
    colors: Colors[scheme] as ThemeColors,
    isDark: scheme === 'dark',
  };
}

export const useThemeStore = create<ThemeStore>((set) => ({
  colorScheme: 'dark',
  colors: Colors.dark as ThemeColors,
  isDark: true,

  toggleTheme: () => {
    set((state) => {
      const newScheme: ColorScheme = state.isDark ? 'light' : 'dark';
      return getThemeForScheme(newScheme);
    });
  },

  setTheme: (scheme) => {
    set(getThemeForScheme(scheme));
  },

  initialize: () => {
    const systemScheme = Appearance.getColorScheme();
    const scheme: ColorScheme = systemScheme === 'light' ? 'light' : 'dark';
    set(getThemeForScheme(scheme));
  },
}));
