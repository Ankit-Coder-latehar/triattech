/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          DEFAULT: '#111827',   /* deep executive obsidian slate */
          dark:    '#090D16',   /* midnight obsidian */
          light:   '#1E293B',   /* elevated slate */
          pale:    '#FFF1F3',   /* soft rose-coral tint */
        },
        accent: {
          DEFAULT: '#FD486E',   /* signature coral-rose midpoint */
          coral:   '#FF7A59',   /* logo gradient start */
          pink:    '#FC2B7B',   /* logo gradient end */
          hover:   '#E92E69',
          dark:    '#C81D56',
          light:   '#FFE4E9',   /* soft pink tint */
          pale:    '#FFF5F6',
        },
      },
      animation: {
        'float':          'float 4s ease-in-out infinite',
        'float-delay-1':  'float 4s ease-in-out 1.3s infinite',
        'float-delay-2':  'float 4s ease-in-out 2.6s infinite',
        'marquee':        'marquee 28s linear infinite',
        'spin-slow':      'spin 20s linear infinite',
        'spin-reverse':   'spinR 30s linear infinite',
        'fade-in-up':     'fadeInUp 0.6s ease forwards',
        'pulse-ring':     'pulseRing 2s ease-in-out infinite',
        'orbit':          'orbit 10s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-12px)' },
        },
        marquee: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        spinR: {
          from: { transform: 'translate(-50%,-50%) rotate(0deg)' },
          to:   { transform: 'translate(-50%,-50%) rotate(-360deg)' },
        },
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(28px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        pulseRing: {
          '0%,100%': { boxShadow: '0 0 0 0 rgba(253,72,110,0.45)' },
          '50%':     { boxShadow: '0 0 0 20px rgba(253,72,110,0)' },
        },
        orbit: {
          from: { transform: 'translate(-50%,-50%) rotate(0deg)' },
          to:   { transform: 'translate(-50%,-50%) rotate(360deg)' },
        },
      },
      backgroundImage: {
        'hero-gradient':     'radial-gradient(ellipse at top right, rgba(252,43,123,0.18) 0%, transparent 50%), radial-gradient(ellipse at bottom left, rgba(255,122,89,0.14) 0%, transparent 50%), linear-gradient(135deg, #090D16 0%, #111827 55%, #191324 100%)',
        'why-gradient':      'radial-gradient(ellipse at top left, rgba(255,122,89,0.14) 0%, transparent 50%), linear-gradient(135deg, #090D16 0%, #131826 100%)',
        'cta-gradient':      'linear-gradient(135deg, #FF7A59 0%, #FD486E 50%, #FC2B7B 100%)',
        'triatech-gradient': 'linear-gradient(135deg, #FF7A59 0%, #FD486E 50%, #FC2B7B 100%)',
      },
      boxShadow: {
        'brand':     '0 6px 24px rgba(17,24,39,0.22)',
        'brand-lg':  '0 12px 40px rgba(17,24,39,0.35)',
        'accent':    '0 6px 24px rgba(253,72,110,0.35)',
        'accent-lg': '0 10px 40px rgba(252,43,123,0.45)',
        'card':      '0 4px 24px rgba(15,23,42,0.06)',
        'card-lg':   '0 16px 48px rgba(15,23,42,0.12)',
      },
    },
  },
  plugins: [],
}
