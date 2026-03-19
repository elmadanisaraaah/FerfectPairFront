/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  '#fafaf9',
          100: '#f5f5f0',
          200: '#e8e6df',
          300: '#d4d0c4',
          400: '#b8b2a0',
          500: '#8c8470',
          600: '#6b6356',
          700: '#524d43',
          800: '#3a3630',
          900: '#1e1c18',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body:    ['"Inter"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}