/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Mysterious Palette
        void: '#121217', // Dark, rich, almost black background
        ebony: '#1a1a22', // Slightly lighter dark background
        mystic: '#302b4d', // Deep violet base for interaction
        gilded: '#bda662', // Muted, ancient gold for titles
        potion: '#781cbf', // Radiant magic purple for highlights
        ember: '#cf4430', // Dangerous red accents/alerts
        essence: '#22b573', // Vibrant green (for adding to planner)
      },
      boxShadow: {
        // Magical glow effects
        'mystic-glow': '0 0 15px 1px rgba(120, 28, 191, 0.4)', // Radiant purple
        'gilded-glow': '0 0 12px 1px rgba(189, 166, 98, 0.3)', // Gilded accent
      }
    },
  },
  plugins: [],
}