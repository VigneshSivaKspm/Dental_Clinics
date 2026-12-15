/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        lumora: {
          primary: '#23483D',
          'primary-dark': '#1B382F',
          secondary: '#91AFA0',
          mint: '#E4EEE8',
          ivory: '#FAF9F5',
          white: '#FFFFFF',
          beige: '#E9DFCE',
          text: '#29332F',
          muted: '#78817B',
          border: '#E8E8E0',
          olive: '#D5DFC9',
        },
      },
      fontFamily: {
        heading: ['Manrope', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      maxWidth: {
        container: '1240px',
      },
      borderRadius: {
        sm: '8px',
        md: '12px',
        lg: '20px',
      },
      boxShadow: {
        soft: '0 12px 35px rgba(35, 72, 61, 0.07)',
        card: '0 8px 24px rgba(35, 72, 61, 0.05)',
        elevated: '0 20px 48px rgba(35, 72, 61, 0.1)',
      },
    },
  },
  plugins: [],
};
