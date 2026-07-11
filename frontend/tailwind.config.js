/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eef4ff',
          100: '#dbe6fe',
          500: '#3b6df6',
          600: '#2953e0',
          700: '#1e40c2',
        },
      },
    },
  },
  plugins: [],
};
