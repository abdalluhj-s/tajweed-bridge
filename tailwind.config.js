/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        emerald: {
          950: '#022C22',
          900: '#064E3B',
          800: '#065F46',
          700: '#047857',
          600: '#059669',
          500: '#10B981',
          100: '#D1FAE5',
          50: '#ECFDF5',
        },
        gold: {
          700: '#B45309',
          600: '#D97706',
          500: '#F59E0B',
          400: '#FBBF24',
          100: '#FEF3C7',
          50: '#FFFBEB',
        },
        cream: {
          DEFAULT: '#FAF8F5',
          100: '#F5F0E6',
          200: '#EAE2D3',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        arabic: ['"Cairo"', '"Tajawal"', 'sans-serif'],
        quran: ['"Amiri"', '"Scheherazade New"', 'serif'],
      },
      boxShadow: {
        card: '0 4px 24px -4px rgba(6, 78, 59, 0.08), 0 1px 4px -1px rgba(15, 23, 42, 0.04)',
        elevated: '0 12px 36px -8px rgba(6, 78, 59, 0.14), 0 4px 12px -2px rgba(15, 23, 42, 0.05)',
      },
    },
  },
  plugins: [],
};
