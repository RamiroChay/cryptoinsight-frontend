/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        matrixBlack: '#0a0a0a',
        matrixGreen: '#00ff41',
      }
    },
  },
  plugins: [],
}