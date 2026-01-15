/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // 墨色背景系列
        ink: {
          900: '#08080c',
          800: '#0d0d14',
          700: '#12121c',
          600: '#1a1a28',
          500: '#252536',
          400: '#32324a',
        },
        // 金色系
        gold: {
          300: '#f0d77a',
          400: '#e6c656',
          500: '#d4af37',
          600: '#b8960c',
          700: '#9a7b00',
        },
        // 玄青色
        cyan: {
          300: '#a8f0eb',
          400: '#7ee8e1',
          500: '#4ecdc4',
          600: '#2db3aa',
          700: '#1a9990',
        },
        // 朱砂红
        red: {
          300: '#ff9a8f',
          400: '#ff6b5b',
          500: '#e74c3c',
          600: '#c0392b',
          700: '#a02d22',
        },
        // 紫色
        purple: {
          300: '#d4a5e8',
          400: '#bb7dd4',
          500: '#9b59b6',
          600: '#7d3c98',
          700: '#5e2d73',
        },
        // 兼容旧代码的别名
        cosmic: {
          50: '#f0f0ff',
          100: '#e0e0ff',
          500: '#1a1a28',
          600: '#12121c',
          700: '#0d0d14',
          800: '#08080c',
          900: '#050508',
        },
        star: {
          300: '#f0d77a',
          400: '#e6c656',
          500: '#d4af37',
          600: '#b8960c',
        },
        ancient: {
          400: '#bb7dd4',
          500: '#9b59b6',
        },
        mystic: {
          400: '#7ee8e1',
          500: '#4ecdc4',
        },
        cinnabar: {
          400: '#ff6b5b',
          500: '#e74c3c',
        },
        jade: {
          400: '#2ed573',
          500: '#22c55e',
        },
      },
      boxShadow: {
        'glow-gold': '0 0 20px rgba(212, 175, 55, 0.25), 0 0 40px rgba(212, 175, 55, 0.1)',
        'glow-cyan': '0 0 20px rgba(78, 205, 196, 0.25), 0 0 40px rgba(78, 205, 196, 0.1)',
        'glow-purple': '0 0 20px rgba(155, 89, 182, 0.25), 0 0 40px rgba(155, 89, 182, 0.1)',
        'glow-red': '0 0 20px rgba(231, 76, 60, 0.25)',
        'inner-glow': 'inset 0 0 20px rgba(212, 175, 55, 0.1)',
        'cosmic': '0 20px 50px rgba(0, 0, 0, 0.5)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-gold': 'linear-gradient(135deg, #f0d77a 0%, #d4af37 50%, #b8960c 100%)',
        'gradient-cyan': 'linear-gradient(135deg, #7ee8e1 0%, #4ecdc4 100%)',
        'gradient-ink': 'linear-gradient(135deg, #08080c 0%, #12121c 50%, #1a1a28 100%)',
        'cosmic-gradient': 'linear-gradient(135deg, #08080c 0%, #12121c 50%, #1a1a28 100%)',
        'gold-gradient': 'linear-gradient(135deg, #f0d77a 0%, #d4af37 100%)',
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 15px rgba(212, 175, 55, 0.2)' },
          '50%': { boxShadow: '0 0 25px rgba(212, 175, 55, 0.35)' },
        },
      },
      fontFamily: {
        sans: ['PingFang SC', 'Microsoft YaHei', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        'kai': ['楷体', 'KaiTi', 'STKaiti', 'serif'],
        'song': ['宋体', 'SimSun', 'STSong', 'serif'],
      },
    },
  },
  plugins: [],
}
