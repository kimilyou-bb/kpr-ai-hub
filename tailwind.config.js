/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#05080F',
          900: '#070B14',
          800: '#0D1220',
          700: '#131929',
          600: '#1A2236',
          500: '#1E2A40',
        },
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.5s ease forwards',
      },
    },
  },
  plugins: [],
}
