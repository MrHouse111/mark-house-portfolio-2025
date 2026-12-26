/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}'
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        obsidian: '#06080D',
        surface: '#0D111A',
        surfaceLight: '#131926',
        tesla: {
          blue: '#38BDF8',
          gold: '#F59E0B',
          emerald: '#10B981'
        }
      }
    },
  },
  plugins: [],
};
