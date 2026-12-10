/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Catppuccin Mocha palette — dark, readable, easy on eyes
        base:     '#1e1e2e',
        mantle:   '#181825',
        crust:    '#11111b',
        surface0: '#313244',
        surface1: '#45475a',
        surface2: '#585b70',
        overlay0: '#6c7086',
        overlay1: '#7f849c',
        overlay2: '#9399b2',
        subtext0: '#a6adc8',
        subtext1: '#bac2de',
        text:     '#cdd6f4',
        lavender: '#b4befe',
        blue:     '#89b4fa',
        sapphire: '#74c7ec',
        sky:      '#89dceb',
        teal:     '#94e2d5',
        green:    '#a6e3a1',
        yellow:   '#f9e2af',
        peach:    '#fab387',
        maroon:   '#eba0ac',
        red:      '#f38ba8',
        mauve:    '#cba6f7',
        pink:     '#f5c2e7',
        flamingo: '#f2cdcd',
        rosewater:'#f5e0dc',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      animation: {
        'spin-slow': 'spin 2s linear infinite',
        'fade-in':   'fadeIn 0.2s ease-out',
        'slide-up':  'slideUp 0.2s ease-out',
      },
      keyframes: {
        fadeIn:  { from: { opacity: 0 },              to: { opacity: 1 } },
        slideUp: { from: { opacity: 0, transform: 'translateY(8px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
      },
      boxShadow: {
        'glow-mauve': '0 0 20px rgba(203,166,247,0.15)',
        'glow-blue':  '0 0 20px rgba(137,180,250,0.15)',
      },
    },
  },
  plugins: [],
};
