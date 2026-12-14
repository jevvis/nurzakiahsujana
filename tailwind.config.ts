import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      // pastel sage, permintaan klien: soft tetapi natural
      colors: { emerald: { 50: '#f5f8f3', 100: '#e9f0e6', 200: '#d6e3d3', 300: '#bfd5c0', 400: '#a3c4ac', 500: '#85ab90', 600: '#668b72', 700: '#557560', 800: '#465f4f', 900: '#3a4e42', 950: '#2a3a30' }, teal: { 50: '#f5f8f3', 100: '#e9f0e6', 200: '#d6e3d3', 300: '#bfd5c0', 400: '#a3c4ac', 500: '#85ab90', 600: '#668b72', 700: '#557560', 800: '#465f4f', 900: '#3a4e42', 950: '#2a3a30' }, green: { 50: '#f5f8f3', 100: '#e9f0e6', 200: '#d6e3d3', 300: '#bfd5c0', 400: '#a3c4ac', 500: '#85ab90', 600: '#668b72', 700: '#557560', 800: '#465f4f', 900: '#3a4e42', 950: '#2a3a30' } },
      fontFamily: {
        sans: ['var(--font-inter)'],
        oswald: ['var(--font-oswald)'],
        script: ['"Dancing Script"', 'cursive'],
      },
      animation: {
        marquee: 'marquee 30s linear infinite',
        'marquee-reverse': 'marquee-reverse 30s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-reverse': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
      },
    },
  },
  plugins: [],
}
export default config
