/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#FF6B35',
        secondary: '#F7931E',
        accent: '#FFC947',
        'background-light': '#FFF8F3',
        'background-dark': '#1A1A2E',
      },
    },
  },
  plugins: [],
}
