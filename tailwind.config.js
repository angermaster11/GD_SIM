// tailwind.config.js
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#4CAF50',
        secondary: '#81C784',
        background: '#F5F5F5',
        card: '#FFFFFF',
        'text-primary': '#212121',
        'text-secondary': '#757575',
        error: '#FF7043',
      }
    },
  },
  plugins: [],
}