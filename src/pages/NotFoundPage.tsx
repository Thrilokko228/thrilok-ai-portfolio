import { Link } from 'react-router-dom';
import { ArrowLeft, Terminal } from 'lucide-react';
import { PROFILE } from '@/data/portfolio';

export function NotFoundPage() {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center bg-obsidian text-ink px-4 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-grid-subtle bg-grid-mask opacity-60" />
      <div className="pointer-events-none absolute inset-0 bg-radial-glow" />

      <div className="relative z-10 max-w-md w-full rounded-2xl border border-slate-800/90 bg-surface/65 p-8 text-center shadow-glass backdrop-blur-md">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-violet/35 bg-violet/10 text-violet-bright mb-5">
          <Terminal className="w-6 h-6" />
        </div>

        <div className="font-mono text-xs uppercase tracking-[0.22em] text-electric-bright">
          Error 404
        </div>
        <h1 className="mt-2 font-display text-3xl font-bold text-ink">
          Route Not Found
        </h1>
        <p className="mt-3 text-sm text-ink-secondary leading-relaxed">
          The page you requested does not exist on <span className="font-mono text-ink">{PROFILE.logo}</span>.
          Return to the portfolio homepage to explore projects and experience.
        </p>

        <Link
          to="/"
          className="mt-7 inline-flex items-center gap-2 rounded-xl bg-electric px-5 py-2.5 text-sm font-semibold text-white hover:bg-electric-bright transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Portfolio
        </Link>
      </div>
    </div>
  );
}
