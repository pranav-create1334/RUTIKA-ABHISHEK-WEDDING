/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        maroon: '#6E0F2E',
        'maroon-dark': '#4A0A20',
        cream: '#F6E7C8',
        ivory: '#FBF3E2',
        gold: '#C9A24B',
        'gold-light': '#E2C37A',
        charcoal: '#3A2326',
        rose: '#E7B7B0',
      },
      fontFamily: {
        script: ['"Great Vibes"', '"Cormorant Garamond"', 'serif'],
        display: ['"Cormorant Garamond"', 'serif'],
        body: ['Jost', '"Cormorant Garamond"', 'serif'],
      },
      transitionTimingFunction: {
        lux: 'cubic-bezier(.22,1,.36,1)',
      },
      maxWidth: {
        phone: '430px',
        content: '1180px',
      },
      boxShadow: {
        paper: '0 30px 80px -40px rgba(58, 35, 38, .55)',
        envelope: '0 36px 70px -34px rgba(26, 4, 12, .8)',
      },
    },
  },
  plugins: [],
};
