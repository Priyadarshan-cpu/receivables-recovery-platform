/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: {
          50: '#effaf7',
          100: '#d7f2ea',
          200: '#b1e5d8',
          300: '#7dd1c0',
          400: '#47b5a3',
          500: '#279b8a',
          600: '#1d7d70',
          700: '#1b645b',
          800: '#1a514a',
          900: '#19433e',
          950: '#0c2a27',
        },
      },
    },
  },
  plugins: [],
};
