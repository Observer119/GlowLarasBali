/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        glow: '#0EA5E9',
        ocean: '#2563EB',
        teal: '#14B8A6',
        umber: '#78350F',
        sand: '#F8FAF3',
        mist: '#E5E7EB',
        stone: '#374151',
        gold: '#FCD34D',
      }
    }
  },
  plugins: [],
};
