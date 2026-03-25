/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'purple-heart': {
          '50': '#eeefff',
          '100': '#dfe1ff',
          '200': '#c5c7ff',
          '300': '#a4a3fe',
          '400': '#897efb',
          '500': '#765ff5',
          '600': '#6941ea',
          '700': '#5831cc',
          '800': '#492da6',
          '900': '#3e2c83',
          '950': '#261a4c',
        },
      },
      // Tipografía más limpia para sistemas retail
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
      },
    },
  },
  plugins: [],
}