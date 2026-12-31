import { motion } from 'framer-motion';
import { ArrowDownRight, Download, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '@/data/portfolio';
import { NeuralCanvas } from '@/components/NeuralCanvas';
import { GitHubIcon, HuggingFaceIcon, LinkedInIcon } from '@/components/SocialIcons';

interface HeroSectionProps {
  onResumeClick: () => void;
}

export function HeroSection({ onResumeClick }: HeroSectionProps) {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-28 pb-20 lg:pt-32 lg:pb-24 overflow-hidden"
    >
      {/* Subtle grid + controlled radial glow */}
      <div className="pointer-events-none absolute inset-0 bg-grid-subtle bg-grid-mask opacity-70" />
      <div className="pointer-events-none absolute inset-0 bg-radial-glow" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left column: Copy & Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            {/* Location + Neutral availability badge */}
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700/60 bg-surface/70 px-3 py-1 font-mono text-[11px] text-ink-secondary">
                <MapPin className="w-3.5 h-3.5 text-cyan" />
                {PROFILE.location}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-slate-700/60 bg-surface/70 px-3 py-1 font-mono text-[11px] text-ink-secondary">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    PROFILE.availability.confirmAvailability
                      ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]'
                      : 'bg-slate-400'
                  }`}
                />
                {PROFILE.availability.confirmAvailability
                  ? PROFILE.availability.confirmedLabel
                  : PROFILE.availability.unconfirmedLabel}
              </span>
            </div>

            <p className="font-mono text-sm text-electric-bright mb-2">
              {PROFILE.shortGreeting}
            </p>

            <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-tight text-ink leading-[1.06]">
              {PROFILE.fullName}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-base sm:text-lg font-medium text-ink">
              <span>{PROFILE.title}</span>
              <span className="hidden sm:inline text-slate-600">|</span>
              <span className="font-mono text-xs sm:text-sm text-violet-bright tracking-wide">
                {PROFILE.subtitle}
              </span>
            </div>

            <p className="mt-6 text-xl sm:text-2xl font-display font-semibold tracking-tight leading-snug text-ink">
              {PROFILE.headline}{' '}
              <span className="text-accent-gradient">{PROFILE.headlineAccent}</span>
            </p>

            <p className="mt-4 max-w-2xl text-sm sm:text-base text-ink-secondary leading-relaxed">
              {PROFILE.heroDescription}
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.015 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                onClick={() => scrollTo('projects')}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-electric to-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_-8px_rgba(59,130,246,0.65)] hover:shadow-[0_14px_34px_-6px_rgba(99,102,241,0.7)] transition-shadow"
              >
                View My Work
                <ArrowDownRight className="w-4 h-4" />
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                onClick={onResumeClick}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-surface/75 backdrop-blur-md px-5 py-3 text-sm font-semibold text-ink hover:border-electric/60 hover:bg-surface-elevated transition-colors"
              >
                <Download className="w-4 h-4 text-electric-bright" />
                Download Resume
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                onClick={() => scrollTo('contact')}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700/60 bg-white/[0.02] px-5 py-3 text-sm font-semibold text-ink-secondary hover:text-ink hover:border-violet/60 transition-colors"
              >
                <Mail className="w-4 h-4 text-violet-bright" />
                Contact Me
              </motion.button>
            </div>

            {/* Social profiles + quick metadata */}
            <div className="mt-9 flex flex-wrap items-center gap-6 pt-6 border-t border-slate-800/80">
              <div className="flex items-center gap-2.5">
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-surface/70 text-ink-secondary hover:border-electric/60 hover:text-electric-bright transition-colors"
                >
                  <LinkedInIcon className="w-4 h-4" />
                </a>
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-surface/70 text-ink-secondary hover:border-electric/60 hover:text-electric-bright transition-colors"
                >
                  <GitHubIcon className="w-4 h-4" />
                </a>
                <a
                  href={PROFILE.links.huggingface}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Hugging Face"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-surface/70 text-ink-secondary hover:border-violet/60 hover:text-violet-bright transition-colors"
                >
                  <HuggingFaceIcon className="w-4 h-4" />
                </a>
              </div>

              <div className="h-6 w-px bg-slate-800 hidden sm:block" aria-hidden="true" />

              <div className="flex items-center gap-5 font-mono text-xs text-ink-secondary">
                <div>
                  <span className="text-ink font-semibold">{PROFILE.experienceYears}</span>{' '}
                  <span className="text-ink-muted">Experience</span>
                </div>
                <div>
                  <span className="text-ink font-semibold">Healthcare AI</span>{' '}
                  <span className="text-ink-muted">Focus</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right column: Animated Neural Network */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <NeuralCanvas />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
