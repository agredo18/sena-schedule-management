/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sena: {
          green: '#39A900',
          'green-dark': '#2d8500',
          'green-light': '#e8f5d9',
          blue: '#003580',
          'blue-dark': '#002560',
          'blue-light': '#e6ecf5',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
