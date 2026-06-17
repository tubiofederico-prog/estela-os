import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Azul noche premium
        night: {
          50: '#EEF1F8',
          100: '#D6DCEC',
          200: '#AEB9D8',
          300: '#7E8DBC',
          400: '#54639A',
          500: '#39477A',
          600: '#2A3563',
          700: '#1E274C',
          800: '#141B38',
          900: '#0B1026',
          950: '#060A1A',
        },
        accent: {
          DEFAULT: '#06B6D4',
          50: '#ECFEFF',
          100: '#CFFAFE',
          400: '#22D3EE',
          500: '#06B6D4',
          600: '#0891B2',
        },
        violet: {
          DEFAULT: '#8B5CF6',
          400: '#A78BFA',
          500: '#8B5CF6',
          600: '#7C3AED',
        },
        success: { DEFAULT: '#10B981', soft: '#D1FAE5' },
        warning: { DEFAULT: '#F59E0B', soft: '#FEF3C7' },
        danger: { DEFAULT: '#EF4444', soft: '#FEE2E2' },
        info: { DEFAULT: '#3B82F6', soft: '#DBEAFE' },
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      borderRadius: {
        xl: '0.875rem',
        '2xl': '1.25rem',
        '3xl': '1.75rem',
      },
      boxShadow: {
        card: '0 1px 3px rgba(11, 16, 38, 0.06), 0 1px 2px rgba(11, 16, 38, 0.04)',
        elevated: '0 4px 12px rgba(11, 16, 38, 0.08), 0 2px 4px rgba(11, 16, 38, 0.04)',
        premium: '0 12px 28px rgba(11, 16, 38, 0.12), 0 6px 12px rgba(11, 16, 38, 0.06)',
        glow: '0 0 0 3px rgba(6, 182, 212, 0.15)',
      },
      keyframes: {
        'fade-in': { '0%': { opacity: '0', transform: 'translateY(6px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        'scale-in': { '0%': { opacity: '0', transform: 'scale(0.96)' }, '100%': { opacity: '1', transform: 'scale(1)' } },
        'slide-in': { '0%': { transform: 'translateX(100%)' }, '100%': { transform: 'translateX(0)' } },
        'pulse-ring': { '0%': { boxShadow: '0 0 0 0 rgba(6,182,212,0.4)' }, '70%': { boxShadow: '0 0 0 12px rgba(6,182,212,0)' }, '100%': { boxShadow: '0 0 0 0 rgba(6,182,212,0)' } },
        shimmer: { '100%': { transform: 'translateX(100%)' } },
      },
      animation: {
        'fade-in': 'fade-in 0.35s ease-out',
        'scale-in': 'scale-in 0.2s ease-out',
        'slide-in': 'slide-in 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        'pulse-ring': 'pulse-ring 1.8s infinite',
        shimmer: 'shimmer 1.5s infinite',
      },
    },
  },
  plugins: [],
}
export default config
