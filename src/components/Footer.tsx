import { NAV_ITEMS, PROFILE } from '@/data/portfolio';
import { GitHubIcon, HuggingFaceIcon, LinkedInIcon } from './SocialIcons';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-900 bg-obsidian py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <div className="font-display text-sm font-bold tracking-[0.16em] text-ink">
              {PROFILE.logo}
            </div>
            <p className="mt-1.5 text-xs text-ink-muted">
              {PROFILE.displayName} · {PROFILE.title} · {PROFILE.location}
            </p>
          </div>

          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-xs text-ink-secondary hover:text-ink transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-surface/60 text-ink-secondary hover:text-electric-bright hover:border-electric/50 transition-colors"
            >
              <LinkedInIcon className="w-4 h-4" />
            </a>
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-surface/60 text-ink-secondary hover:text-electric-bright hover:border-electric/50 transition-colors"
            >
              <GitHubIcon className="w-4 h-4" />
            </a>
            <a
              href={PROFILE.links.huggingface}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Hugging Face"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-surface/60 text-ink-secondary hover:text-violet-bright hover:border-violet/50 transition-colors"
            >
              <HuggingFaceIcon className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11px] text-ink-muted font-mono">
          <span>© {year} {PROFILE.displayName}. All rights reserved.</span>
          <span>Built with React · TypeScript · Tailwind · Framer Motion</span>
        </div>
      </div>
    </footer>
  );
}
