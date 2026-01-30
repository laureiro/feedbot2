/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
      },
      colors: {
        'feed-green': '#22c55e',      // Verde claro (para "Feed")
        'bot-green': '#166534',        // Verde oscuro (para "Bot")
        'feed-light': '#dcfce7',       // Verde muy claro para fondos
        'feed-dark': '#14532d',        // Verde muy oscuro para textos
      },
    },
  },
  plugins: [require('daisyui')],
  daisyui: {
    themes: [
      {
        feedbot: {
          "primary": "#22c55e",
          "secondary": "#166534",
          "accent": "#4ade80",
          "neutral": "#1f2937",
          "base-100": "#ffffff",
          "info": "#3b82f6",
          "success": "#22c55e",
          "warning": "#f59e0b",
          "error": "#ef4444",
        },
      },
    ],
  },
}
