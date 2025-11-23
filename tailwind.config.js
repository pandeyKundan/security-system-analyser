/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        neon: {
          50: '#e6fff9',
          100: '#bff8e9',
          400: '#11ffcc',
          600: '#05b38a'
        },
        cyber: {
          bg: '#0b0f16',
          panel: '#0f1720',
          accent: '#0ea5f7'
        }
      },
      boxShadow: {
        neon: '0 0 10px rgba(16, 185, 129, 0.08), inset 0 1px 0 rgba(255,255,255,0.02)'
      }
    }
  },
  plugins: []
}