import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, PencilLine } from 'lucide-react';
import { EXPERIENCE_ITEMS } from '@/data/portfolio';
import { SectionHeading } from '@/components/SectionHeading';

export function ExperienceSection() {
  return (
    <section id="experience" className="relative py-24 lg:py-32 border-t border-slate-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="02"
          eyebrow="Career Timeline"
          title="Experience"
          description="Current and previous professional experience across Generative AI, Agentic AI, and enterprise healthcare software engineering."
        />

        <div className="relative max-w-4xl">
          {/* Vertical line */}
          <div
            className="absolute left-4 sm:left-6 top-2 bottom-2 w-px bg-gradient-to-b from-electric via-violet/60 to-slate-800"
            aria-hidden="true"
          />

          <div className="space-y-10">
            {EXPERIENCE_ITEMS.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="relative pl-12 sm:pl-16"
              >
                {/* Node dot */}
                <span
                  className="absolute left-[10px] sm:left-[18px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-electric bg-obsidian shadow-[0_0_12px_rgba(59,130,246,0.65)]"
                  aria-hidden="true"
                />

                <div className="rounded-2xl border border-slate-800/90 bg-surface/60 p-6 sm:p-7 hover:border-electric/40 transition-colors">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-electric/30 bg-electric/10 px-3 py-1 font-mono text-xs text-electric-bright">
                      <Calendar className="w-3.5 h-3.5" />
                      {item.period}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-ink-muted">
                      <MapPin className="w-3.5 h-3.5" />
                      {item.location}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-semibold text-ink">
                    {item.role}
                  </h3>

                  <div className="mt-1.5 flex flex-wrap items-center gap-2 text-sm text-ink-secondary">
                    <span className="inline-flex items-center gap-1.5">
                      <Briefcase className="w-4 h-4 text-violet-bright" />
                      {item.company}
                    </span>
                    {(item.companyIsPlaceholder || item.roleIsPlaceholder) && (
                      <span className="inline-flex items-center gap-1 rounded border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 font-mono text-[10px] text-amber-300">
                        <PencilLine className="w-3 h-3" />
                        Editable placeholder
                      </span>
                    )}
                  </div>

                  <p className="mt-4 text-sm text-ink-secondary leading-relaxed">
                    {item.summary}
                  </p>

                  <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                    {item.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-ink-secondary"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan"
                          aria-hidden="true"
                        />
                        <span className="leading-relaxed">{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2 pt-5 border-t border-slate-800/80">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-slate-700/60 bg-obsidian/70 px-2.5 py-1 font-mono text-[11px] text-ink-secondary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
