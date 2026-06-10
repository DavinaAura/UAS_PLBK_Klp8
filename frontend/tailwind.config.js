/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#2563EB',
        secondary: '#3B82F6',
        softBlue: '#DBEAFE',
        lightBlue: '#EFF6FF',
        bg: '#F8FAFC',
      },
    },
  },
  plugins: [],
};
