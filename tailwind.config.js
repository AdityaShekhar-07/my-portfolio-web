/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // <--- Check this line carefully!
  ],
  theme: {
    extend: {
      colors: {
        gaming: {
          neon: "#00f3ff",
          purple: "#bc13fe",
          dark: "#0a0a0a",
          card: "#161616"
        }
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'monospace'],
      }
    },
  },
  plugins: [],
}