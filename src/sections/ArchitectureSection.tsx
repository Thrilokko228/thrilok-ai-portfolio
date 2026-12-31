import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Cpu, Database, ShieldCheck } from 'lucide-react';
import { ARCHITECTURE_PILLARS } from '@/data/portfolio';
import { SectionHeading } from '@/components/SectionHeading';

const pillarIcons = {
  'rag-arch': Database,
  'agentic-arch': Cpu,
  'enterprise-arch': ShieldCheck,
};

const accentStyles = {
  blue: {
    ring: 'border-electric/50 bg-electric/10 text-electric-bright',
    dot: 'bg-electric-bright',
    bar: 'from-electric to-cyan',
  },
  violet: {
    ring: 'border-violet/50 bg-violet/10 text-violet-bright',
    dot: 'bg-violet-bright',
    bar: 'from-violet to-electric',
  },
  cyan: {
    ring: 'border-cyan/50 bg-cyan/10 text-cyan',
    dot: 'bg-cyan',
    bar: 'from-cyan to-electric',
  },
};

export function ArchitectureSection() {
  const [selectedId, setSelectedId] = useState(ARCHITECTURE_PILLARS[0].id);
  const activePillar =
    ARCHITECTURE_PILLARS.find((p) => p.id === selectedId) ?? ARCHITECTURE_PILLARS[0];
  const style = accentStyles[activePillar.accent];

  return (
    <section
      id="architecture"
      className="relative py-24 lg:py-32 bg-midnight/60 border-t border-slate-900"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="05"
          eyebrow="System Design"
          title="How I Build Intelligent AI Systems"
          description="Three interconnected engineering layers behind reliable RAG pipelines, autonomous agentic workflows, and enterprise-grade AI deployments."
        />

        {/* Interactive pillar selector cards */}
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8"
          role="tablist"
          aria-label="Architecture categories"
        >
          {ARCHITECTURE_PILLARS.map((pillar) => {
            const Icon = pillarIcons[pillar.id as keyof typeof pillarIcons] ?? Cpu;
            const isSelected = pillar.id === selectedId;
            const pStyle = accentStyles[pillar.accent];

            return (
              <button
                key={pillar.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(pillar.id)}
                className={`text-left rounded-2xl border p-5 transition-all duration-300 ${
                  isSelected
                    ? 'border-electric/55 bg-surface-elevated shadow-glow-blue'
                    : 'border-slate-800/90 bg-surface/50 hover:border-slate-700 hover:bg-surface/80'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border ${pStyle.ring}`}>
                    <Icon className="w-4 h-4" />
                  </span>
                  <span className="font-mono text-xs text-ink-muted">
                    LAYER {pillar.label}
                  </span>
                </div>
                <div className="font-display text-lg font-semibold text-ink">
                  {pillar.title}
                </div>
                <p className="mt-1.5 text-xs text-ink-secondary leading-relaxed">
                  {pillar.summary}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active interactive blueprint diagram */}
        <div className="rounded-2xl border border-slate-800/90 bg-obsidian/80 p-6 sm:p-8 shadow-glass overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePillar.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-slate-800/80">
                <div>
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
                    Architecture Blueprint · {activePillar.label}
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-ink">
                    {activePillar.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {activePillar.principles.map((p) => (
                    <span
                      key={p}
                      className="rounded-full border border-slate-700/70 bg-surface px-3 py-1 font-mono text-[11px] text-ink-secondary"
                    >
                      {p}
                    </span>
                  ))}
                </div>
              </div>

              {/* Connected 4-stage pipeline */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {activePillar.layers.map((layer, index) => (
                  <motion.div
                    key={layer.title}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.06, duration: 0.35 }}
                    className="relative rounded-xl border border-slate-700/60 bg-surface/75 p-5"
                  >
                    <div
                      className={`absolute inset-x-0 top-0 h-[2px] rounded-t-xl bg-gradient-to-r ${style.bar} opacity-80`}
                    />
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-mono text-xs text-ink-muted">
                        STAGE 0{index + 1}
                      </span>
                      {index < activePillar.layers.length - 1 && (
                        <ArrowRight
                          className="hidden lg:block w-4 h-4 text-slate-500"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <h4 className="font-display text-base font-semibold text-ink">
                      {layer.title}
                    </h4>
                    <p className="mt-2 text-xs text-ink-secondary leading-relaxed">
                      {layer.detail}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
