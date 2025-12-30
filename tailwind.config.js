/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        background: '#0f172a',
        surface: '#1e293b',
        primary: '#6366f1',
        'primary-hover': '#4f46e5',
      },
      boxShadow: {
        'glow': '0 0 20px rgba(99,102,241,0.3)',
      }
    },
  },
  plugins: [],
}