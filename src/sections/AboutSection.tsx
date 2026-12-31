import { motion } from 'framer-motion';
import { Download, Layers, Shield, Sparkles, Workflow } from 'lucide-react';
import profileImage from '@/assets/profile.jpg';
import { ABOUT_CONTENT, PROFILE } from '@/data/portfolio';
import { SectionHeading } from '@/components/SectionHeading';

interface AboutSectionProps {
  onResumeClick: () => void;
}

const focusIcons = [Sparkles, Workflow, Shield, Layers];

export function AboutSection({ onResumeClick }: AboutSectionProps) {
  return (
    <section id="about" className="section-divider relative py-24 lg:py-32 bg-midnight/35">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="01"
          eyebrow="Profile"
          title="About Me"
          description="Focused on turning complex healthcare and enterprise workflows into grounded, reliable, and scalable AI systems."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Portrait Card with subtle aura frame */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-4 relative group"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-1 rounded-3xl bg-gradient-to-br from-electric/30 via-violet/20 to-cyan/25 opacity-55 blur-xl transition-opacity duration-500 group-hover:opacity-90"
            />
            <div className="relative rounded-2xl glass-panel p-3 overflow-hidden">
              <div className="aspect-[4/5] w-full overflow-hidden rounded-xl bg-obsidian">
                <img
                  src={profileImage}
                  alt={`${PROFILE.displayName}, ${PROFILE.title}`}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>

              <div className="mt-4 px-1 pb-1">
                <div className="font-display text-base font-semibold text-ink">
                  {PROFILE.displayName}
                </div>
                <div className="mt-0.5 font-mono text-xs text-electric-bright">
                  {PROFILE.title}
                </div>
                <div className="mt-2 flex items-center justify-between text-xs text-ink-muted border-t border-slate-800 pt-2.5">
                  <span>{PROFILE.location}</span>
                  <span className="font-mono">{PROFILE.experienceYears} exp.</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Narrative & Engineering Focus */}
          <div className="lg:col-span-8 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: 0.06 }}
              className="space-y-4 text-base text-ink-secondary leading-relaxed"
            >
              {ABOUT_CONTENT.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </motion.div>

            {/* Focus grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ABOUT_CONTENT.focusAreas.map((area, idx) => {
                const Icon = focusIcons[idx % focusIcons.length];
                return (
                  <motion.div
                    key={area.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.45, delay: idx * 0.06 }}
                    className="rounded-xl border border-slate-800/90 bg-surface/55 p-5 hover:border-electric/40 transition-colors"
                  >
                    <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-electric/30 bg-electric/10 text-electric-bright mb-3">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="font-display text-sm font-semibold text-ink">
                      {area.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-ink-secondary leading-relaxed">
                      {area.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={onResumeClick}
                className="inline-flex items-center gap-2 rounded-xl border border-electric/45 bg-electric/15 px-5 py-2.5 text-sm font-semibold text-ink hover:bg-electric/25 transition-colors"
              >
                <Download className="w-4 h-4 text-electric-bright" />
                Download Resume
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
