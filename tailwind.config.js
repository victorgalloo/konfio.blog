/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        sm: '1.5rem',
        lg: '2rem',
      },
      screens: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
        '2xl': '80rem', // aligns visually with max-w-7xl sections
      },
    },
    extend: {
      colors: {
        konfio: {
          primary: '#1E40AF',
          secondary: '#3B82F6',
          accent: '#60A5FA',
        },
        // Aliases to allow using bg-primary/text-primary in components
        primary: '#1E40AF',
        secondary: '#3B82F6',
        accent: '#60A5FA',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'translateY(-4px) scale(0.98)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 0 0 rgba(59,130,246,0.0), 0 0 0 0 rgba(30,64,175,0.0)' },
          '100%': { boxShadow: '0 10px 35px -15px rgba(30,64,175,0.35)' },
        },
        shine: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(200%)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 600ms ease-out both',
        'fade-in-up': 'fade-in-up 700ms cubic-bezier(0.16, 1, 0.3, 1) both',
        'scale-in': 'scale-in 180ms ease-out both',
        float: 'float 6s ease-in-out infinite',
        glow: 'glow 800ms ease-out both',
        shine: 'shine 1.2s ease-in-out',
      },
      boxShadow: {
        'card': '0 20px 60px -30px rgba(15, 23, 42, 0.25)',
      },
    },
  },
  plugins: [],
}


