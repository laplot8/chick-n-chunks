import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        ink: '#111111',
        charcoal: '#191919',
        ivory: '#FFF8ED',
        crimson: '#D71920',
        gold: '#F4B942',
        muted: '#B9B3AA'
      },
      boxShadow: {
        soft: '0 18px 50px rgba(0,0,0,.12)',
        glow: '0 0 0 1px rgba(244,185,66,.16), 0 24px 80px rgba(215,25,32,.16)'
      }
    }
  },
  plugins: []
};
export default config;
