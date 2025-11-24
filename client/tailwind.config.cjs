const plugin = require('tailwindcss/plugin');

const skeuoPlugin = plugin(({ addUtilities, theme }) => {
  addUtilities({
    '.paper-texture': {
      backgroundImage: 'linear-gradient(135deg, rgba(255,255,255,0.08), rgba(0,0,0,0.05))',
      boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.1)'
    },
    '.lux-emboss': {
      boxShadow: `inset 2px 2px 6px rgba(0,0,0,0.35), inset -2px -2px 6px rgba(255,255,255,0.08)`
    }
  });
});

module.exports = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#0a0a0a',
        porcelain: '#f8f8f6',
        platinum: '#e5e5e1',
        shadow: '#1c1c1c'
      },
      boxShadow: {
        'lux-soft': '12px 12px 30px rgba(0,0,0,0.35)',
        'lux-hard': '4px 6px 18px rgba(0,0,0,0.6)',
        'lux-inner': 'inset -6px -6px 20px rgba(255,255,255,0.1)'
      }
    }
  },
  plugins: [skeuoPlugin]
};
