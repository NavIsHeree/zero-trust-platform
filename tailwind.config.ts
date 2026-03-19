import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: '#000000',
        panel: '#0a0a0a',
        border: '#1a1a1a',
        matrix: '#39ff14',
        threat: '#ff0000',
        warn: '#ff6600',
        safe: '#00ff88',
      },
      fontFamily: {
        mono: ['"Space Mono"', 'monospace'],
      },
      keyframes: {
        'scan': {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
        'blink': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.3' },
        },
        'glow-pulse': {
          '0%, 100%': { boxShadow: '0 0 5px rgba(57, 255, 20, 0.2)' },
          '50%': { boxShadow: '0 0 20px rgba(57, 255, 20, 0.4)' },
        },
      },
      animation: {
        'scan': 'scan 4s linear infinite',
        'blink': 'blink 1s ease-in-out infinite',
        'glow-pulse': 'glow-pulse 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
export default config;
