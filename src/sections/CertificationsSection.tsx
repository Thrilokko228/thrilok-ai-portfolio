import { motion } from 'framer-motion';
import { Award, GraduationCap, PencilLine } from 'lucide-react';
import {
  CERTIFICATION_PLACEHOLDERS,
  EDUCATION_PLACEHOLDERS,
} from '@/data/portfolio';
import { SectionHeading } from '@/components/SectionHeading';

export function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="relative py-24 lg:py-32 border-t border-slate-900"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="06"
          eyebrow="Credentials"
          title="Education & Certifications"
          description="Academic background and verified AI certifications across IBM, AWS Skill Builder, and OpenAI Academy."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Education */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl border border-slate-800/90 bg-surface/60 p-6 sm:p-7"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-electric/35 bg-electric/10 text-electric-bright">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-ink">Education</h3>
                <p className="text-xs text-ink-muted font-mono">Academic record</p>
              </div>
            </div>

            <div className="space-y-4">
              {EDUCATION_PLACEHOLDERS.map((edu) => (
                <div
                  key={edu.id}
                  className={`rounded-xl p-5 transition-colors ${
                    edu.isPlaceholder
                      ? 'border border-dashed border-slate-700/80 bg-obsidian/60'
                      : 'border border-slate-800/90 bg-obsidian/70 hover:border-electric/45'
                  }`}
                >
                  {(edu.date || edu.isPlaceholder) && (
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="font-mono text-xs text-ink-muted">{edu.date}</span>
                      {edu.isPlaceholder && (
                        <span className="inline-flex items-center gap-1 rounded border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 font-mono text-[10px] text-amber-300">
                          <PencilLine className="w-3 h-3" />
                          Placeholder
                        </span>
                      )}
                    </div>
                  )}
                  <h4 className="font-display text-base font-semibold text-ink">
                    {edu.title}
                  </h4>
                  {edu.issuer && (
                    <p className="mt-1 text-sm text-ink-secondary">{edu.issuer}</p>
                  )}
                  {edu.credentialId && (
                    <p className="mt-2 font-mono text-[11px] text-ink-muted">
                      {edu.credentialId}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="rounded-2xl border border-slate-800/90 bg-surface/60 p-6 sm:p-7"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-violet/35 bg-violet/10 text-violet-bright">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-ink">
                  Certifications
                </h3>
                <p className="text-xs text-ink-muted font-mono">
                  Verified credentials
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {CERTIFICATION_PLACEHOLDERS.map((cert) => (
                <div
                  key={cert.id}
                  className={`rounded-xl p-5 transition-colors ${
                    cert.isPlaceholder
                      ? 'border border-dashed border-slate-700/80 bg-obsidian/60'
                      : 'border border-slate-800/90 bg-obsidian/70 hover:border-violet/45'
                  }`}
                >
                  {(cert.date || cert.isPlaceholder) && (
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="font-mono text-xs text-ink-muted">
                        {cert.date ?? ''}
                      </span>
                      {cert.isPlaceholder && (
                        <span className="inline-flex items-center gap-1 rounded border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 font-mono text-[10px] text-amber-300">
                          <PencilLine className="w-3 h-3" />
                          Placeholder
                        </span>
                      )}
                    </div>
                  )}
                  <h4 className="font-display text-base font-semibold text-ink">
                    {cert.title}
                  </h4>
                  <p className="mt-1 text-sm text-violet-bright">{cert.issuer}</p>
                  {cert.credentialId && (
                    <p className="mt-2 font-mono text-[11px] text-ink-muted">
                      {cert.credentialId}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
