export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      boxShadow: {
        glow: '0 35px 60px rgba(66, 153, 225, 0.15)',
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #4f46e5 0%, #3b82f6 100%)',
      },
    },
  },
  plugins: [],
};
