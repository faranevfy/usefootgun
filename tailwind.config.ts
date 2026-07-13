import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        footgun: {
          bad: '#ef4444',
          good: '#22c55e',
          warn: '#f59e0b',
        },
      },
    },
  },
  plugins: [],
}

export default config
