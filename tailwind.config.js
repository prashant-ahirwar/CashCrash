export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: 'rgb(var(--bg) / <alpha-value>)',
        ink: 'rgb(var(--ink) / <alpha-value>)',
        paper: 'rgb(var(--paper) / <alpha-value>)',
        red: '#E11D2E',
        yellow: '#FFD400',
        green: '#2E7D32',
      },
      boxShadow: {
        brutal: '6px 6px 0 0 rgb(var(--ink) / 1)',
        brutalSm: '4px 4px 0 0 rgb(var(--ink) / 1)',
        brutalLg: '10px 10px 0 0 rgb(var(--ink) / 1)',
      },
      borderWidth: {
        3: '3px',
      },
      borderRadius: {
        brutal: '6px',
      },
      fontFamily: {
        display: ['Space Grotesk', 'system-ui', 'sans-serif'],
        mono: ['IBM Plex Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      letterSpacing: {
        tightish: '-0.02em',
      },
    },
  },
  plugins: [],
}

