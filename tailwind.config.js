/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {},
  },
  plugins: [],
  // Let MUI handle most visual styling; Tailwind is for layout utilities only
  corePlugins: {
    preflight: false, // Prevent Tailwind reset from conflicting with MUI baseline
  },
};
