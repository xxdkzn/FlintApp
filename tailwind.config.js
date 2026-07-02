/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          violet: '#7C3AED',
          pink:   '#EC4899',
          amber:  '#F59E0B',
          mint:   '#10B981',
          dark:   '#1E1B2E',
        }
      },
      borderRadius: {
        'xl':  '16px',
        '2xl': '24px',
      },
    },
  },
  plugins: [],
}