/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#7AB730',
          dark: '#5f8f22',
          light: '#f4faec',
        },
        charcoal: '#212121',
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
        malayalam: ['"Baloo Chettan 2"', 'Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
