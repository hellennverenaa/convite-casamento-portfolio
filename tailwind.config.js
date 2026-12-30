/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        moss: {
          DEFAULT: '#2C3525',
          dark: '#2C3525',
          light: '#3D4934'
        },
        wood: {
          DEFAULT: '#4A3B2C',
          dark: '#4A3B2C',
          light: '#8C6D53'
        },
        olive: {
          DEFAULT: '#596C42',
          hover: '#2C3525',
          light: '#6F8752'
        },
        sage: {
          DEFAULT: '#A9B79B',
          light: '#E8ECE1',
          pale: '#F1F4ED'
        },
        sand: {
          DEFAULT: '#FAF7F2',
          dark: '#EFEAE1'
        },
        gold: {
          DEFAULT: '#D4AF37',
          dark: '#C5A880',
          light: '#F4E8C1'
        }
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'serif'],
        montserrat: ['Montserrat', 'sans-serif'],
        sans: ['Inter', 'sans-serif']
      }
    },
  },
  plugins: [],
}
