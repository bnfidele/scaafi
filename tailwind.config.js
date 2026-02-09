export default {
  content: [
    "./index.html",
    "./pages/**/*.html",
    "./scripts/**/*.js",
    "./components/**/*.html",
    "./assets/**/*.html",
  ],
  theme: {
    extend: {
      fontFamily: {
        roboto: ['Roboto', 'sans-serif'],
      },
      colors: {
        'primary': '#1e3a8a',
        'primary-dark': '#0f172a',
        'primary-light': '#3b82f6',
        'secondary': '#0891b2',
        'secondary-light': '#06b6d4',
        'accent': '#7c3aed',
        'accent-light': '#ec4899',
        'glass-dark': '#0F1419',
        'glass-light': 'rgba(255, 255, 255, 0.72)',
      },
      backdropBlur: {
        'xs': '2px',
      },
      animation: {
        blob: 'blob 7s infinite',
        'slide-in': 'slideIn 0.5s ease-out',
        'fade-in-up': 'fadeInUp 0.5s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        float: 'float 3s ease-in-out infinite',
      },
      keyframes: {
        blob: {
          '0%': { transform: 'translate(0, 0) scale(1)' },
          '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
          '100%': { transform: 'translate(0, 0) scale(1)' },
        },
        slideIn: {
          from: { opacity: '0', transform: 'translateX(-20px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      spacing: {
        'safe-top': 'max(20px, env(safe-area-inset-top))',
        'safe-bottom': 'max(20px, env(safe-area-inset-bottom))',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      },
    },
  },
  plugins: [],
  safelist: [
    'from-primary',
    'to-primary-light',
    'bg-primary',
    'text-primary',
    'border-primary',
    'hover:text-primary-light',
    'hover:border-primary',
    'focus:border-primary',
    'focus:ring-primary',
  ],
}
