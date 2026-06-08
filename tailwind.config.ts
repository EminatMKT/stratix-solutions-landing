import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Page background + dark hero/CTA bands.
        // Defined as a small scale so existing `via-black-800` / `to-black-800`
        // gradient utilities resolve cleanly after the navy→black rename.
        black: {
          DEFAULT: '#09090B',
          700: '#1F1F25',
          800: '#18181B',
          900: '#000000',
        },
        surface: '#18181B',

        // Primary accent. Full scale so `bg-violet`, `bg-violet/30`,
        // `from-violet`, `to-violet-700` all work.
        violet: {
          DEFAULT: '#7C3AED',
          50: '#F5F3FF',
          100: '#EDE9FE',
          200: '#DDD6FE',
          300: '#C4B5FD',
          400: '#A78BFA',
          500: '#8B5CF6',
          600: '#7C3AED',
          700: '#6D28D9',
          800: '#5B21B6',
          900: '#4C1D95',
        },
        violetLight: '#8B5CF6',
        lilac: '#C4B5FD',

        slate: {
          DEFAULT: '#3D3D52',
          ink: '#1F1F33',
          mute: '#6B6B82',
          line: '#E4E4EE',
        },
        mist: '#F4F2FB',
        cream: '#FAFBFD',
      },
      fontFamily: {
        sans: ['var(--font-poppins)', 'system-ui', 'sans-serif'],
        display: ['var(--font-poppins)', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        container: '1240px',
        narrow: '880px',
      },
      boxShadow: {
        card: '0 4px 24px rgba(9, 9, 11, 0.10)',
        lift: '0 18px 40px -12px rgba(9, 9, 11, 0.30)',
        glow: '0 0 0 1px rgba(124, 58, 237, 0.22), 0 22px 44px -14px rgba(124, 58, 237, 0.45)',
        product: '0 30px 80px -20px rgba(9, 9, 11, 0.55)',
      },
    },
  },
  plugins: [],
}

export default config
