/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        noir: {
          DEFAULT: '#080507',
          deep: '#050304',
          soft: '#140C10',
          card: '#1D1217',
        },
        satin: {
          50: '#FFF9FB',
          100: '#FDF0F5',
          200: '#FAD6E4',
          300: '#F4ABC7',
          400: '#E87CA6',
          500: '#D85B8D',
        },
        blush: {
          50: '#FFF8FA',
          100: '#FCE4EC',
          200: '#F8BBD0',
          300: '#F48FB1',
        },
        peach: {
          soft: '#FFF0EB',
          warm: '#FDE2D8',
        },
        berry: {
          DEFAULT: '#E2699A',
          deep: '#D81B60',
          dark: '#AD1457',
        },
        rosegold: {
          light: '#F3DCD6',
          DEFAULT: '#E0BFB8',
          dark: '#C59A91',
        },
        ink: {
          DEFAULT: '#1A0F14',
          muted: '#5E4B53',
          soft: '#947D87',
        },
      },
      fontFamily: {
        script: ['"Alex Brush"', 'cursive'],
        serif: ['"Playfair Display"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'rosy-sm': '0 6px 20px -4px rgba(232, 124, 166, 0.14)',
        'rosy-md': '0 14px 36px -8px rgba(232, 124, 166, 0.22)',
        'rosy-lg': '0 24px 55px -12px rgba(26, 15, 20, 0.16)',
        'satin-glow': '0 10px 30px -6px rgba(244, 171, 199, 0.55)',
      },
      borderRadius: {
        '2xl': '16px',
        '3xl': '24px',
        '4xl': '32px',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.5s ease-out forwards',
        'float-slow': 'floatSlow 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
