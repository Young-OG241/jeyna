import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        ink: '#171315',
        blush: '#f7dce7',
        rose: '#d88aa5',
        roseDark: '#9e536f',
        cream: '#fffafc'
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Arial', 'sans-serif'],
        display: ['var(--font-playfair)', 'Georgia', 'serif']
      },
      boxShadow: {
        soft: '0 18px 50px rgba(58, 25, 38, 0.10)'
      }
    }
  },
  plugins: []
};

export default config;
