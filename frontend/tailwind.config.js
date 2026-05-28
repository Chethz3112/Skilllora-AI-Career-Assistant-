/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        dark: {
          900: '#070a13',
          800: '#0c1122',
          700: '#151c33',
          600: '#1e294b',
        },
        brand: {
          500: '#6366f1', // indigo-500
          600: '#4f46e5', // indigo-600
          purple: '#8b5cf6',
          violet: '#7c3aed',
          accent: '#10b981', // emerald-500
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        outfit: ['Outfit', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      }
    },
  },
  plugins: [],
}
