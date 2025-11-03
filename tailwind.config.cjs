/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    container: {
      center: true,
      padding: '1.5rem',
      screens: {
        lg: '1120px',
        xl: '1240px',
      },
    },
    extend: {
      colors: {
        primary: '#6C5CE7',
        accent: '#00D1FF',
        dark: '#0A0A0A',
        muted: '#808080',
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
      },
      spacing: {
        section: '6rem',
        sectionLg: '8rem',
      },
    },
  },
  plugins: [],
};
