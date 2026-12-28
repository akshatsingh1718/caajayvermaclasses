import type { Config } from 'tailwindcss';

// Design tokens. Navy, amber and the red come from the institute's own banners and logo.
export default {
  content: ['./app/**/*.tsx', './components/**/*.tsx'],
  theme: {
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      white: '#FFFFFF',
      ink: '#0A1F44',
      muted: '#4A5B78',
      navy: { DEFAULT: '#0B3F86', deep: '#082F66' },
      amber: { DEFAULT: '#FFC038', soft: '#FFE3A3' },
      red: '#D8201F',
      mist: '#EDF2F9',
      line: '#C9D6E8',
    },
    fontSize: {
      sm: ['0.9375rem', '1.5'],
      base: ['1.0625rem', '1.6'],
      lg: ['1.25rem', '1.5'],
      xl: ['1.5rem', '1.3'],
      '2xl': ['clamp(1.875rem, 1.4rem + 2vw, 2.75rem)', '1.1'],
      hero: ['clamp(2.625rem, 1.6rem + 4.4vw, 5rem)', '1'],
    },
    extend: {
      fontFamily: { sans: ['var(--font-rupee)', 'var(--font-anek)', 'system-ui', 'sans-serif'] },
      maxWidth: { page: '76rem', prose: '42rem' },
      borderRadius: { card: '1.25rem' },
      spacing: { section: 'clamp(4rem, 2.5rem + 6vw, 7.5rem)' },
    },
  },
} satisfies Config;
