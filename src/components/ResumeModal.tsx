import { AnimatePresence, motion } from 'framer-motion';
import { FileText, Mail, X } from 'lucide-react';
import { PROFILE } from '@/data/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-obsidian/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.22 }}
            className="w-full max-w-lg rounded-2xl border border-slate-700/60 bg-midnight p-6 shadow-glass"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="rounded-lg border border-electric/35 bg-electric/10 p-2.5 text-electric-bright">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h3 id="resume-modal-title" className="text-lg font-semibold text-ink">
                    Resume PDF Not Yet Uploaded
                  </h3>
                  <p className="text-xs text-ink-muted font-mono">
                    No fictional resume generated
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg p-1.5 text-ink-secondary hover:text-ink"
                aria-label="Close dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="mt-4 text-sm text-ink-secondary leading-relaxed">
              To enable instant one-click PDF downloads without serving a placeholder file, add your
              latest resume PDF at:
            </p>
            <div className="mt-3 rounded-lg border border-slate-800 bg-obsidian px-3.5 py-2.5 font-mono text-xs text-cyan break-all">
              portfolio/public/resume/{PROFILE.resume.fileName}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE.email}?subject=Resume%20Request%20-%20${encodeURIComponent(
                  PROFILE.displayName
                )}`}
                className="inline-flex items-center gap-2 rounded-lg bg-electric px-4 py-2.5 text-sm font-medium text-white hover:bg-electric-bright transition-colors"
              >
                <Mail className="w-4 h-4" />
                Request via Email
              </a>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-surface px-4 py-2.5 text-sm font-medium text-ink hover:border-electric/60 transition-colors"
              >
                View LinkedIn Profile
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
