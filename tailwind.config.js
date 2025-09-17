/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(220, 70%, 50%)',
        accent: 'hsl(150, 70%, 45%)',
        surface: 'hsl(0, 0%, 100%)',
        background: 'hsl(210, 20%, 95%)',
        'text-primary': 'hsl(210, 10%, 20%)',
        'text-secondary': 'hsl(210, 10%, 50%)',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'xl': '24px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '24px',
        'xxl': '32px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(210, 10%, 10%, 0.1)',
        'modal': '0 12px 32px hsla(210, 10%, 10%, 0.16)',
      },
      backgroundImage: {
        'gradient-main': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'gradient-purple': 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        'gradient-blue': 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        'gradient-orange': 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
      }
    },
  },
  plugins: [],
}