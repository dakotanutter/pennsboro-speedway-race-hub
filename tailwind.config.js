/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        midnight: '#030303',
        steel: '#9ca3af',
        neon: '#1d9bff',
        neonSoft: '#58b8ff',
        panel: 'rgba(12, 16, 24, 0.78)'
      },
      boxShadow: {
        neon: '0 0 14px rgba(29, 155, 255, 0.35), 0 0 40px rgba(29, 155, 255, 0.18)',
        'neon-strong': '0 0 20px rgba(29, 155, 255, 0.4), 0 0 70px rgba(29, 155, 255, 0.28)'
      },
      backgroundImage: {
        'hero-grid':
          'linear-gradient(rgba(29, 155, 255, 0.09) 1px, transparent 1px), linear-gradient(90deg, rgba(29, 155, 255, 0.09) 1px, transparent 1px)'
      },
      animation: {
        float: 'float 8s ease-in-out infinite',
        pulseGlow: 'pulseGlow 2.6s ease-in-out infinite',
        drift: 'drift 24s ease-in-out infinite alternate'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        },
        pulseGlow: {
          '0%, 100%': {
            boxShadow: '0 0 18px rgba(29, 155, 255, 0.25), 0 0 44px rgba(29, 155, 255, 0.08)'
          },
          '50%': {
            boxShadow: '0 0 24px rgba(88, 184, 255, 0.45), 0 0 72px rgba(29, 155, 255, 0.18)'
          }
        },
        drift: {
          '0%': { transform: 'scale(1.08) translate3d(0, 0, 0)' },
          '100%': { transform: 'scale(1.15) translate3d(-1.5%, -1%, 0)' }
        }
      }
    }
  },
  plugins: []
};
