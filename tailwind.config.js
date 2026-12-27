/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FFF9F6',
        ivory: '#FAF4EC',
        blush: '#FBE8EA',
        blushDeep: '#F5D6DA',
        rose: '#D96B7D',
        berry: '#E85D75',
        wine: '#4A1C24',
        espresso: '#2A1E1B',
        roast: '#241610',
        caramel: '#C8925A',
        sage: '#E9EFE6',
        matcha: '#2F4F2F',
      },
      fontFamily: {
        serif: ['"Playfair Display"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        warm: '0 12px 40px -12px rgba(42, 30, 27, 0.12)',
        warmLg: '0 24px 60px -18px rgba(42, 30, 27, 0.18)',
        roseGlow: '0 14px 30px -10px rgba(217, 107, 125, 0.45)',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      animation: {
        shimmer: 'shimmer 1.8s linear infinite',
        float: 'float 4.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
