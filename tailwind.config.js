/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        slate: {
          900: '#0f172a',
          800: '#1e293b',
          700: '#334155',
          600: '#475569',
          500: '#64748b',
          400: '#94a3b8',
          300: '#cbd5e1',
          200: '#e2e8f0',
        },
        pink: {
          500: '#ec4899',
          600: '#db2777',
        },
        rose: {
          500: '#f43f5e',
          600: '#e11d48',
        },
        emerald: {
          400: '#34d399',
          500: '#10b981',
        },
        red: {
          400: '#f87171',
        },
        yellow: {
          400: '#facc15',
        },
      },
    },
  },
  plugins: [],
}
