/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        // Dark theme
        background: {
          DEFAULT: '#0F0F1A',
          light: '#FFFFFF',
        },
        surface: {
          DEFAULT: '#1A1A2E',
          elevated: '#232340',
          light: '#F5F5FF',
        },
        primary: {
          DEFAULT: '#7C5CFC',
          light: '#9B82FC',
        },
        secondary: {
          DEFAULT: '#A78BFA',
          light: '#C4B5FD',
        },
        accent: '#6366F1',
        success: {
          DEFAULT: '#22C55E',
          light: '#4ADE80',
        },
        error: {
          DEFAULT: '#EF4444',
          light: '#F87171',
        },
        warning: {
          DEFAULT: '#F59E0B',
          light: '#FBBF24',
        },
        'text-primary': '#FFFFFF',
        'text-secondary': '#E5E7EB',
        'text-muted': '#9CA3AF',
        border: {
          DEFAULT: '#2D2D4A',
          light: '#3D3D5C',
        },
      },
      fontFamily: {
        'poppins-bold': ['Poppins_700Bold'],
        'poppins-semibold': ['Poppins_600SemiBold'],
        'poppins-medium': ['Poppins_500Medium'],
        'poppins-regular': ['Poppins_400Regular'],
        'inter-regular': ['Inter_400Regular'],
        'inter-medium': ['Inter_500Medium'],
        'inter-semibold': ['Inter_600SemiBold'],
        'inter-bold': ['Inter_700Bold'],
      },
      borderRadius: {
        'card': '20px',
        'button': '100px',
        'input': '14px',
      },
      spacing: {
        'screen-padding': '20px',
        'tab-bar': '70px',
        'header': '56px',
      },
    },
  },
  plugins: [],
};
