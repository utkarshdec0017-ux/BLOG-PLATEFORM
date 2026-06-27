export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['Georgia', 'ui-serif', 'serif']
      },
      colors: {
        ink: '#151515',
        leaf: '#2f6f4e',
        coral: '#e36b53',
        skywash: '#d7ecf2'
      },
      boxShadow: {
        soft: '0 14px 35px rgba(20, 26, 31, 0.08)'
      }
    }
  },
  plugins: []
};
