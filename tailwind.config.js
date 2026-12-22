/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        lavender: {
          50: '#f8f5ff',
          100: '#f1e9ff',
          200: '#e3d4ff',
          300: '#d0b7ff',
          400: '#b791ff',
          500: '#a271ff',
          600: '#8b55f0',
          700: '#743ad4',
          800: '#5f2fa8',
          900: '#4d2680',
        },
        soft: {
          50: '#fdfcff',
          100: '#f7f5fd',
          200: '#ede8fa',
          300: '#ddd4f4',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      boxShadow: {
        card: '0 8px 24px -8px rgba(139, 85, 240, 0.18)',
        lift: '0 16px 40px -12px rgba(139, 85, 240, 0.35)',
      },
    },
  },
  plugins: [],
};