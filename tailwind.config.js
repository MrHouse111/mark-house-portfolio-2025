/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}'
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', '"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        graphite: '#0A0C10',
        panel: '#10141B',
        panelAlt: '#141922',
        line: '#1E2532',
        steel: '#38BDF8'
      }
    },
  },
  plugins: [],
};
