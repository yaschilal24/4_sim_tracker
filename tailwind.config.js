// FILE: tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: 'class', // Add or change this line
  content: ['./app/**/*.{ts,tsx}', './src/**/*.{ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        bg: { primary: '#0B1220', secondary: '#111A2E', card: '#1A2438' },
        text: { primary: '#F5F7FA', secondary: '#8B95A8', tertiary: '#5A6578' },
        accent: { blue: '#1E4FD8', green: '#4ADE80', amber: '#F59E0B', red: '#EF4444' },
        sim: { 1: '#3B82F6', 2: '#8B5CF6', 3: '#10B981', 4: '#F59E0B' },
        border: { subtle: '#1E293B' },
      },
      fontFamily: {
        sans: ['System'],
      },
    },
  },
  plugins: [],
};