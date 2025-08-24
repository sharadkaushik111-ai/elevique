/** @type {import('tailwindcss').Config} */
const { fontFamily } = require('tailwindcss/defaultTheme');
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', ...fontFamily.sans],
      },
      colors: {
        brand: {
          teal: "#006472",
          mint: "#39FFD5",
          cyan: "#0892ab",
          dark: "#0b0b0b",
          'dark-blue': '#050a12'
        }
      },
      boxShadow: {
        neon: "0 0 25px rgba(57, 255, 213, .35)",
        'neon-cyan': "0 0 25px rgba(8, 146, 171, .35)"
      },
      animation: {
        'border-spin': 'border-spin 7s linear infinite',
        'shine': 'shine 5s linear infinite',
      },
      keyframes: {
        'border-spin': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'shine': {
          '0%': { 'background-position': '200% 0' },
          '100%': { 'background-position': '-200% 0' },
        },
      },
    },
  },
  plugins: [],
};
