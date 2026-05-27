module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        neonBlue: '#7cc7ff',
        neonPink: '#ff7bc3',
        neonViolet: '#b16dff',
        neonGreen: '#74ffda',
      },
      backdropBlur: {
        xs: '8px',
      },
    },
  },
  plugins: [],
};
