import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, FileCode2, GitBranch, Layers } from 'lucide-react';
import { PROJECTS } from '@/data/portfolio';
import { ProjectCaseStudy } from '@/types/portfolio';
import { SectionHeading } from '@/components/SectionHeading';
import { ProjectCaseStudyModal } from '@/components/ProjectCaseStudyModal';
import { SpotlightCard } from '@/components/SpotlightCard';

const diagramIcons = {
  rag: Layers,
  agentic: GitBranch,
  'multi-agent': FileCode2,
};

export function ProjectsSection() {
  const [activeProject, setActiveProject] = useState<ProjectCaseStudy | null>(null);

  return (
    <section id="projects" className="section-divider relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="04"
          eyebrow="Featured Work"
          title="Projects & Case Studies"
          description="Selected Generative AI and Agentic AI engineering systems. Select any project to inspect the full architecture diagram, implementation workflow, security considerations, and evaluation approach."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, idx) => {
            const Icon = diagramIcons[project.diagramType];
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="flex"
              >
                <SpotlightCard
                  glowColor={
                    idx === 1
                      ? 'rgba(139, 92, 246, 0.16)'
                      : idx === 2
                      ? 'rgba(34, 211, 238, 0.15)'
                      : 'rgba(59, 130, 246, 0.16)'
                  }
                  className="group flex flex-col w-full rounded-2xl glass-panel p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-electric/55 hover:shadow-glow-blue"
                >
                  <div className="flex flex-col h-full">
                {/* Top row */}
                <div className="flex items-center justify-between gap-3 mb-5">
                  <span className="font-mono text-xs text-violet-bright tracking-[0.18em]">
                    PROJECT {project.index}
                  </span>
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700/70 bg-obsidian text-electric-bright">
                    <Icon className="w-4 h-4" />
                  </div>
                </div>

                <div className="font-mono text-[11px] uppercase tracking-wider text-cyan/90 mb-2">
                  {project.category}
                </div>

                <h3 className="font-display text-xl font-semibold text-ink leading-snug group-hover:text-electric-bright transition-colors">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm text-ink-secondary leading-relaxed">
                  {project.shortDescription}
                </p>

                {/* Reported outcomes if provided */}
                {project.reportedOutcomes && (
                  <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-2.5">
                    {project.reportedOutcomes.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-lg border border-slate-800 bg-obsidian/70 px-3 py-2"
                      >
                        <div className="font-display text-lg font-semibold text-ink">
                          {metric.value}
                        </div>
                        <div className="text-[10px] text-ink-muted leading-tight mt-0.5">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Key highlights preview */}
                <ul className="mt-5 space-y-1.5 text-xs text-ink-secondary flex-1">
                  {project.highlights.slice(0, 4).map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1 w-1 rounded-full bg-electric-bright shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech tags */}
                <div className="mt-5 flex flex-wrap gap-1.5 pt-4 border-t border-slate-800/80">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-slate-700/60 bg-obsidian/70 px-2 py-0.5 font-mono text-[10px] text-ink-secondary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Case Study button */}
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-electric/40 bg-electric/10 px-4 py-2.5 text-sm font-medium text-ink hover:bg-electric/25 hover:border-electric transition-colors"
                  >
                    Open Case Study &amp; Diagram
                    <ArrowUpRight className="w-4 h-4 text-electric-bright transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                  </div>
                </SpotlightCard>
              </motion.article>
            );
          })}
        </div>
      </div>

      <ProjectCaseStudyModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
