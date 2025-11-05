/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#00BFA6',
        accent: '#E0F7FA',
        darkslate: '#043915',
      },
    },
  },
  plugins: [],
};