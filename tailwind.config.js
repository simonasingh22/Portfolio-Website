/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: 'rgb(var(--bg) / <alpha-value>)',
        card: 'rgb(var(--card) / <alpha-value>)',
        text: 'rgb(var(--text) / <alpha-value>)',
        muted: 'rgb(var(--muted) / <alpha-value>)',
        border: 'rgb(var(--border) / <alpha-value>)',
        accent: 'rgb(var(--accent) / <alpha-value>)',
        accent2: 'rgb(var(--accent2) / <alpha-value>)',
      },
      boxShadow: {
        soft: '0 10px 30px rgb(0 0 0 / 0.35)',
        glow: '0 0 0 1px rgb(var(--border) / 0.65), 0 18px 60px rgb(0 0 0 / 0.45)',
      },
      backgroundImage: {
        'grid-fade':
          'radial-gradient(1200px 500px at 15% 15%, rgb(var(--accent) / 0.18), transparent 60%), radial-gradient(900px 450px at 85% 10%, rgb(var(--accent2) / 0.14), transparent 55%), radial-gradient(800px 500px at 50% 95%, rgb(var(--accent) / 0.10), transparent 55%)',
      },
    },
  },
  plugins: [],
}

