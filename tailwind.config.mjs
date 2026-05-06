/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        conduit: {
          bg:         '#07080d',
          surface:    '#0c0f18',
          'surface-2':'#111520',
          border:     'rgba(232, 99, 28, 0.14)',
          'border-dim':'rgba(255,255,255,0.06)',
          text:       '#dde4ef',
          muted:      '#5a6b82',
          orange:     '#e8631c',
          'orange-dim':'#b84e17',
          'orange-glow':'rgba(232, 99, 28, 0.18)',
          blue:       '#3d7fd4',
        },
      },
      fontFamily: {
        display: ['"Barlow Condensed"', 'sans-serif'],
        body:    ['"Outfit"', 'system-ui', 'sans-serif'],
        mono:    ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'orange-glow': '0 0 48px rgba(232, 99, 28, 0.20)',
        'orange-soft': '0 0 24px rgba(232, 99, 28, 0.12)',
        'card':        '0 1px 3px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.05)',
      },
    },
  },
  plugins: [],
};
