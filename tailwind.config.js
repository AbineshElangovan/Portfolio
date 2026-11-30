/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        pearl: '#FFFFFF',
        alabaster: '#FBF9F5',
        porcelain: '#F3EFE8',
        sand: '#E9E3D8',
        champagne: '#C9A66B',
        'champagne-light': '#DFC596',
        'champagne-deep': '#8D6E3B',
        titanium: '#1A1D23',
        'slate-dark': '#1E293B',
        'slate-muted': '#475569',
        'slate-subtle': '#64748B',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Arimo"', '"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        'pearl-sm': '0 4px 20px rgba(0, 0, 0, 0.04)',
        'pearl-md': '0 12px 35px rgba(0, 0, 0, 0.07)',
        'pearl-lg': '0 25px 60px rgba(0, 0, 0, 0.1)',
        'gold-glow': '0 8px 30px rgba(201, 166, 107, 0.28)',
      },
      backgroundImage: {
        'pearl-sheen': 'linear-gradient(135deg, #FFFFFF 0%, #FAF8F4 100%)',
        'champagne-gold': 'linear-gradient(135deg, #DFCA9E 0%, #C9A66B 60%, #9B7841 100%)',
      },
    },
  },
  plugins: [],
};
