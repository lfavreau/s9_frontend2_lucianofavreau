/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    fontSize: {
      xs: ['0.75rem', { lineHeight: '1.5' }],
      base: ['1rem', { lineHeight: '1.5' }],
      '2xl': ['1.5rem', { lineHeight: '1.25' }],
      '4xl': ['2.25rem', { lineHeight: '1.25' }]
    },
    fontWeight: {
      normal: '400',
      bold: '700'
    },
    lineHeight: {
      tight: '1.25',
      normal: '1.5'
    },
    letterSpacing: {
      normal: '0em'
    },
    extend: {
      fontFamily: {
        sans: ['"Montserrat Variable"', 'Montserrat', 'ui-sans-serif', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
};
