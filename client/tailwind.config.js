/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: {
          bg: '#fbfbfa',
          surface: '#ffffff',
          card: '#ffffff',
          border: '#e8e8e5',
          borderLight: '#f0f0ed',
          ink: '#191919',
          muted: '#737373',
          brand: '#2563eb',
          brandLight: '#eff6ff',
          brandDark: '#1d4ed8'
        }
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['JetBrains Mono', 'Menlo', 'monospace']
      }
    },
  },
  plugins: [],
}
