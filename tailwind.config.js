/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#05070D',
        midnight: '#090D18',
        surface: '#0E1424',
        'surface-elevated': '#131B30',
        electric: '#3B82F6',
        'electric-bright': '#60A5FA',
        violet: '#8B5CF6',
        'violet-bright': '#A78BFA',
        cyan: '#22D3EE',
        ink: '#F8FAFC',
        'ink-secondary': '#94A3B8',
        'ink-muted': '#64748B',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      backgroundImage: {
        'radial-glow':
          'radial-gradient(ellipse 80% 60% at 50% -20%, rgba(59,130,246,0.16), rgba(139,92,246,0.08) 45%, transparent 75%)',
        'card-shine':
          'linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.01) 45%, rgba(59,130,246,0.04) 100%)',
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(0, 0, 0, 0.45)',
        'glow-blue': '0 0 40px -10px rgba(59, 130, 246, 0.35)',
        'glow-violet': '0 0 40px -10px rgba(139, 92, 246, 0.35)',
      },
      animation: {
        'pulse-slow': 'pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
};
