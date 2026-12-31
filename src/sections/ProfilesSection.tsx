import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Star } from 'lucide-react';
import { PROFILE, SOCIAL_PROFILES } from '@/data/portfolio';
import { SectionHeading } from '@/components/SectionHeading';
import {
  GitHubIcon,
  HuggingFaceIcon,
  LinkedInIcon,
} from '@/components/SocialIcons';

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
}

const iconMap = {
  github: GitHubIcon,
  huggingface: HuggingFaceIcon,
  linkedin: LinkedInIcon,
};

export function ProfilesSection() {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [repoStatus, setRepoStatus] = useState<'loading' | 'loaded' | 'unavailable'>('loading');

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    fetch(
      `https://api.github.com/users/${PROFILE.githubUsername}/repos?sort=updated&per_page=3`,
      { signal: controller.signal }
    )
      .then((res) => {
        if (!res.ok) throw new Error('GitHub API unavailable');
        return res.json();
      })
      .then((data: unknown) => {
        if (!active) return;
        if (Array.isArray(data) && data.length > 0) {
          setRepos(data.slice(0, 3) as GitHubRepo[]);
          setRepoStatus('loaded');
        } else {
          setRepoStatus('unavailable');
        }
      })
      .catch(() => {
        if (!active) return;
        setRepoStatus('unavailable');
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  return (
    <section
      id="profiles"
      className="relative py-24 lg:py-32 bg-midnight/60 border-t border-slate-900"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="07"
          eyebrow="Presence"
          title="Developer Profiles"
          description="Explore public repositories, open-source AI work, and professional updates across verified profiles."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SOCIAL_PROFILES.map((profile, idx) => {
            const Icon = iconMap[profile.id];
            return (
              <motion.a
                key={profile.id}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="group flex flex-col rounded-2xl border border-slate-800/90 bg-surface/60 p-6 transition-all duration-300 hover:border-electric/50 hover:shadow-glow-blue"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-700/70 bg-obsidian text-ink group-hover:text-electric-bright group-hover:border-electric/50 transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <ExternalLink className="w-4 h-4 text-ink-muted group-hover:text-electric-bright transition-colors" />
                </div>

                <h3 className="font-display text-lg font-semibold text-ink">
                  {profile.name}
                </h3>
                <div className="font-mono text-xs text-cyan mt-0.5">{profile.handle}</div>
                <p className="mt-3 text-sm text-ink-secondary leading-relaxed flex-1">
                  {profile.description}
                </p>

                <div className="mt-5 pt-4 border-t border-slate-800/80 text-xs font-semibold text-electric-bright group-hover:translate-x-0.5 transition-transform">
                  {profile.cta} →
                </div>
              </motion.a>
            );
          })}
        </div>

        {/* Live public GitHub repositories if available */}
        {repoStatus === 'loaded' && repos.length > 0 && (
          <div className="mt-10 rounded-2xl border border-slate-800/90 bg-obsidian/60 p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-ink-secondary">
                Recent Public GitHub Repositories
              </span>
              <span className="font-mono text-[10px] text-cyan">
                Live via api.github.com
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {repos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-slate-800 bg-surface/60 p-4 hover:border-electric/45 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-sm font-medium text-ink truncate">
                      {repo.name}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-ink-muted shrink-0">
                      <Star className="w-3.5 h-3.5" />
                      {repo.stargazers_count}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-ink-secondary line-clamp-2">
                    {repo.description || 'Public repository on GitHub.'}
                  </p>
                  {repo.language && (
                    <div className="mt-3 font-mono text-[10px] text-violet-bright">
                      {repo.language}
                    </div>
                  )}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
