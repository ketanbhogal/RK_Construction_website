/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        construction: {
          yellow: '#FFC107', // JCB Yellow
          yellowHover: '#E0A800',
          dark: '#0F0F12', // Coal Black
          gray: '#1A1A1E', // Dark Gray background
          lightGray: '#25252B', // Accent cards
          accentWhite: '#FFFFFF',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
