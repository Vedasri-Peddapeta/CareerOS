/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#6657D9',
          50: '#F3F1FD',
          100: '#E5E0FA',
          200: '#CEC4F5',
          500: '#6657D9',
          600: '#5546C6',
          700: '#4537AD',
        },
        secondary: {
          DEFAULT: '#8B7CF6',
          50: '#F5F3FF',
          100: '#EDE9FE',
        },
        surface: '#FFFFFF',
        canvas: '#F8FAFC',
        ink: '#172033',
        muted: '#64748B',
        success: '#16A34A',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(23, 32, 51, 0.04), 0 6px 20px rgba(102, 87, 217, 0.05)',
        'card-hover': '0 4px 12px rgba(23, 32, 51, 0.06), 0 12px 28px rgba(102, 87, 217, 0.09)',
      },
    },
  },
  plugins: [],
};
