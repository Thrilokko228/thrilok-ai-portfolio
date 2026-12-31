import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Brain,
  Cloud,
  Code2,
  Cpu,
  Database,
  Server,
  ShieldCheck,
  Workflow,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '@/data/portfolio';
import { SectionHeading } from '@/components/SectionHeading';

const categoryIcons: Record<string, typeof Code2> = {
  programming: Code2,
  genai: Brain,
  frameworks: Workflow,
  agentic: Cpu,
  vectordb: Database,
  backend: Server,
  cloud: Cloud,
  devops: ShieldCheck,
};

const accentBorders = {
  blue: 'hover:border-electric/50',
  violet: 'hover:border-violet/50',
  cyan: 'hover:border-cyan/50',
};

const accentBadge = {
  blue: 'border-electric/30 bg-electric/10 text-electric-bright',
  violet: 'border-violet/30 bg-violet/10 text-violet-bright',
  cyan: 'border-cyan/30 bg-cyan/10 text-cyan',
};

export function SkillsSection() {
  const [selectedId, setSelectedId] = useState<string>('all');

  const visibleCategories =
    selectedId === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedId);

  return (
    <section id="skills" className="relative py-24 lg:py-32 bg-midnight/60 border-t border-slate-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="03"
          eyebrow="Technical Stack"
          title="Skills & Capabilities"
          description="Core technologies across Generative AI, Agentic orchestration, backend services, cloud AI platforms, and production operations. No arbitrary proficiency percentages."
        />

        {/* Interactive category filter */}
        <div
          className="flex flex-wrap gap-2 mb-10"
          role="tablist"
          aria-label="Filter skills by category"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedId === 'all'}
            onClick={() => setSelectedId('all')}
            className={`rounded-lg px-3.5 py-2 text-xs font-mono transition-colors border ${
              selectedId === 'all'
                ? 'border-electric/60 bg-electric/15 text-ink'
                : 'border-slate-800 bg-surface/60 text-ink-secondary hover:text-ink hover:border-slate-700'
            }`}
          >
            All ({SKILL_CATEGORIES.length})
          </button>
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={selectedId === cat.id}
              onClick={() => setSelectedId(cat.id)}
              className={`rounded-lg px-3.5 py-2 text-xs font-mono transition-colors border ${
                selectedId === cat.id
                  ? 'border-electric/60 bg-electric/15 text-ink'
                  : 'border-slate-800 bg-surface/60 text-ink-secondary hover:text-ink hover:border-slate-700'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Categorized grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {visibleCategories.map((category, idx) => {
            const Icon = categoryIcons[category.id] ?? Cpu;
            return (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                className={`group rounded-2xl border border-slate-800/90 bg-surface/60 p-5 transition-all duration-300 ${accentBorders[category.accent]}`}
              >
                <div
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border mb-4 transition-transform group-hover:scale-105 ${accentBadge[category.accent]}`}
                >
                  <Icon className="w-5 h-5" />
                </div>

                <h3 className="font-display text-base font-semibold text-ink">
                  {category.title}
                </h3>
                <p className="mt-1.5 text-xs text-ink-muted leading-relaxed">
                  {category.description}
                </p>

                <ul className="mt-4 flex flex-wrap gap-2">
                  {category.items.map((item) => (
                    <li
                      key={item.name}
                      className="rounded-md border border-slate-700/60 bg-obsidian/75 px-2.5 py-1 text-xs font-medium text-ink-secondary group-hover:text-ink transition-colors"
                    >
                      {item.name}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
