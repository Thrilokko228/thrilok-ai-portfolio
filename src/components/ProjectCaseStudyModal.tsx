import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  Lock,
  ShieldCheck,
  Target,
  Wrench,
  X,
  BarChart3,
  AlertTriangle,
} from 'lucide-react';
import { ProjectCaseStudy } from '@/types/portfolio';
import { ArchitectureDiagram } from './ArchitectureDiagram';

interface ProjectCaseStudyModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
}

export function ProjectCaseStudyModal({ project, onClose }: ProjectCaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-obsidian/85 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-700/60 bg-midnight shadow-glass"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sticky header */}
            <div className="sticky top-0 z-20 flex items-start justify-between gap-4 px-6 py-5 border-b border-slate-800/80 bg-midnight/95 backdrop-blur-md">
              <div>
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-electric-bright uppercase tracking-wider">
                  <span>Case Study {project.index}</span>
                  <span className="text-ink-muted">·</span>
                  <span className="text-violet-bright">{project.category}</span>
                </div>
                <h3
                  id="case-study-title"
                  className="mt-1.5 text-xl sm:text-2xl font-semibold text-ink"
                >
                  {project.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="shrink-0 rounded-lg border border-slate-700/70 bg-surface/80 p-2 text-ink-secondary hover:text-ink hover:border-electric/60 transition-colors"
                aria-label="Close case study"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8 space-y-8">
              {/* Technology Stack */}
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-slate-700/60 bg-surface px-2.5 py-1 font-mono text-xs text-ink-secondary"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Reported outcomes */}
              {project.reportedOutcomes && project.reportedOutcomes.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {project.reportedOutcomes.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-xl border border-electric/25 bg-electric/5 p-4"
                    >
                      <div className="font-display text-2xl sm:text-3xl font-semibold text-ink">
                        {metric.value}
                      </div>
                      <div className="mt-1 text-xs text-ink-secondary">{metric.label}</div>
                    </div>
                  ))}
                </div>
              )}

              {/* Overview / Problem / Solution */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="rounded-xl border border-slate-800 bg-surface/50 p-5">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-electric-bright mb-2.5">
                    <Target className="w-4 h-4" />
                    Overview
                  </div>
                  <p className="text-sm text-ink-secondary leading-relaxed">
                    {project.caseStudy.overview}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-800 bg-surface/50 p-5">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-violet-bright mb-2.5">
                    <AlertTriangle className="w-4 h-4" />
                    Business Problem
                  </div>
                  <p className="text-sm text-ink-secondary leading-relaxed">
                    {project.caseStudy.problem}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-800 bg-surface/50 p-5">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan mb-2.5">
                    <Wrench className="w-4 h-4" />
                    Proposed Solution
                  </div>
                  <p className="text-sm text-ink-secondary leading-relaxed">
                    {project.caseStudy.solution}
                  </p>
                </div>
              </div>

              {/* System Architecture Diagram */}
              <div>
                <h4 className="text-base font-semibold text-ink mb-3">
                  System Architecture Flow
                </h4>
                <ArchitectureDiagram
                  title={`${project.diagramType.toUpperCase()} Pipeline Architecture`}
                  steps={project.diagramSteps}
                />
              </div>

              {/* Implementation Workflow */}
              <div className="rounded-xl border border-slate-800 bg-surface/40 p-5 sm:p-6">
                <h4 className="text-base font-semibold text-ink mb-4">
                  Implementation Workflow
                </h4>
                <ol className="space-y-3">
                  {project.caseStudy.implementationWorkflow.map((step, i) => (
                    <li key={step} className="flex items-start gap-3 text-sm text-ink-secondary">
                      <span className="shrink-0 mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-electric/15 border border-electric/35 font-mono text-[11px] text-electric-bright">
                        {i + 1}
                      </span>
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Challenges / Security / Evaluation */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="rounded-xl border border-slate-800 bg-surface/40 p-5">
                  <div className="flex items-center gap-2 text-sm font-semibold text-ink mb-3">
                    <CheckCircle2 className="w-4 h-4 text-electric-bright" />
                    Key Challenges
                  </div>
                  <ul className="space-y-2.5 text-sm text-ink-secondary">
                    {project.caseStudy.challenges.map((item) => (
                      <li key={item} className="leading-relaxed">
                        • {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-slate-800 bg-surface/40 p-5">
                  <div className="flex items-center gap-2 text-sm font-semibold text-ink mb-3">
                    <ShieldCheck className="w-4 h-4 text-cyan" />
                    Security Considerations
                  </div>
                  <ul className="space-y-2.5 text-sm text-ink-secondary">
                    {project.caseStudy.security.map((item) => (
                      <li key={item} className="leading-relaxed">
                        • {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-slate-800 bg-surface/40 p-5">
                  <div className="flex items-center gap-2 text-sm font-semibold text-ink mb-3">
                    <BarChart3 className="w-4 h-4 text-violet-bright" />
                    Performance &amp; Evaluation
                  </div>
                  <ul className="space-y-2.5 text-sm text-ink-secondary">
                    {project.caseStudy.evaluation.map((item) => (
                      <li key={item} className="leading-relaxed">
                        • {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Transparency footer */}
              <div className="flex items-start gap-3 rounded-xl border border-slate-700/50 bg-obsidian/70 p-4 text-xs text-ink-secondary">
                <Lock className="w-4 h-4 shrink-0 mt-0.5 text-ink-muted" />
                <p className="leading-relaxed">{project.caseStudy.outcomesNote}</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
