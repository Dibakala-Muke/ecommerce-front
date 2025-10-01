const plugin = require('tailwindcss/plugin');

module.exports = {
  content: ['./src/**/*.{html,ts}'], // Ajustez selon vos fichiers
  theme: {
    extend: {},
  },
  plugins: [
    plugin(function ({ addVariant }) {
      addVariant('dark', '&:where(.dark, .dark *)');
    }),
  ],
};
