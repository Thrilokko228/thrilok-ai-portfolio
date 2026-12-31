import { ArrowRight, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';
import { DiagramStep } from '@/types/portfolio';

interface ArchitectureDiagramProps {
  steps: DiagramStep[];
  title: string;
}

const accentStyles = {
  blue: 'border-electric/45 bg-electric/10 text-electric-bright',
  violet: 'border-violet/45 bg-violet/10 text-violet-bright',
  cyan: 'border-cyan/45 bg-cyan/10 text-cyan',
};

export function ArchitectureDiagram({ steps, title }: ArchitectureDiagramProps) {
  return (
    <div className="rounded-xl border border-slate-700/50 bg-obsidian/80 p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3 mb-5 pb-3 border-b border-slate-800/80">
        <span className="font-mono text-xs uppercase tracking-[0.16em] text-ink-secondary">
          {title}
        </span>
        <span className="font-mono text-[10px] text-ink-muted">
          {steps.length} pipeline stages
        </span>
      </div>

      {/* Responsive horizontal flow on desktop, vertical structured flow on mobile */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 relative">
        {steps.map((step, index) => {
          const accent = accentStyles[step.accent ?? 'blue'];
          const isLast = index === steps.length - 1;
          return (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05, duration: 0.35 }}
              className="relative flex flex-col"
            >
              <div
                className={`h-full rounded-lg border p-3.5 transition-colors hover:bg-surface-elevated/90 ${accent}`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-mono text-[10px] opacity-80">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {!isLast && (
                    <ArrowRight
                      className="hidden sm:block w-3.5 h-3.5 opacity-60"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <div className="font-display text-sm font-semibold text-ink leading-snug">
                  {step.label}
                </div>
                <div className="mt-1 text-xs text-ink-secondary leading-relaxed">
                  {step.sublabel}
                </div>
              </div>
              {!isLast && (
                <div className="flex justify-center py-1 sm:hidden" aria-hidden="true">
                  <ChevronDown className="w-4 h-4 text-ink-muted" />
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
