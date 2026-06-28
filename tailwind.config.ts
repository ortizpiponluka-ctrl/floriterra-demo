import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: 'var(--color-primary)',
        secondary: 'var(--color-secondary)',
        accent: 'var(--color-accent)',
        cream: '#F7F4EE',
        mist: '#EAE7E0',
        earth: '#2C2419',
        sage: '#8B9E8A',
      },
      animation: {
        'fade-up': 'fadeUp 0.9s var(--ease-out) forwards',
      },
    },
  },
  plugins: [],
}

export default config
