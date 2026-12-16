/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: '#FAF8F5',
        sand: '#EFECE6',
        linen: '#F4F1EA',
        sage: {
          soft: '#E6ECE8',
          DEFAULT: '#8FA395',
          dark: '#7D9284',
          deep: '#667B6D',
        },
        taupe: {
          light: '#8E7F75',
          DEFAULT: '#6E5D52',
          dark: '#57483F',
        },
        espresso: {
          DEFAULT: '#2C2420',
          muted: '#6E5D52',
          soft: '#8E827A',
        },
        hairline: '#E5E0D8',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      borderRadius: {
        lg: '8px',
        xl: '12px',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.25s ease-out forwards',
      },
    },
  },
  plugins: [],
};
