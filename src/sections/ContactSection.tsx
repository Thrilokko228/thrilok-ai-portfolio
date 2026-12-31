import { FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Mail,
  MapPin,
  Send,
  Settings2,
} from 'lucide-react';
import { PROFILE } from '@/data/portfolio';
import { SectionHeading } from '@/components/SectionHeading';
import {
  GitHubIcon,
  HuggingFaceIcon,
  LinkedInIcon,
} from '@/components/SocialIcons';

const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined;
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined;

const isConfigured = Boolean(
  FORMSPREE_ENDPOINT || (EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY)
);

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  companyWebsite: string; // Honeypot field for spam protection
}

const initialState: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
  companyWebsite: '',
};

export function ContactSection() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState<string>('');

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (form.name.trim().length < 2) next.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.subject.trim().length < 3) next.subject = 'Please add a short subject.';
    if (form.message.trim().length < 15) {
      next.message = 'Please share a message of at least 15 characters.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFeedback('');

    // Honeypot triggered — silently pretend success to deter bots
    if (form.companyWebsite.trim()) {
      setStatus('success');
      setFeedback('Message received.');
      setForm(initialState);
      return;
    }

    if (!validate()) return;

    if (!isConfigured) {
      // Fallback: open pre-filled email client with clear status notice
      const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
        form.subject.trim()
      )}&body=${encodeURIComponent(
        `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
      )}`;
      window.location.href = mailtoUrl;
      setStatus('error');
      setFeedback(
        'No email delivery service is configured in environment variables yet. Your default email client has been opened as a fallback.'
      );
      return;
    }

    setStatus('submitting');
    try {
      if (FORMSPREE_ENDPOINT) {
        const res = await fetch(FORMSPREE_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            subject: form.subject.trim(),
            message: form.message.trim(),
          }),
        });
        if (!res.ok) throw new Error('Form submission failed');
      } else {
        const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            service_id: EMAILJS_SERVICE_ID,
            template_id: EMAILJS_TEMPLATE_ID,
            user_id: EMAILJS_PUBLIC_KEY,
            template_params: {
              from_name: form.name.trim(),
              from_email: form.email.trim(),
              subject: form.subject.trim(),
              message: form.message.trim(),
            },
          }),
        });
        if (!res.ok) throw new Error('EmailJS delivery failed');
      }

      setStatus('success');
      setFeedback('Thank you for reaching out. Your message has been sent successfully.');
      setForm(initialState);
    } catch {
      setStatus('error');
      setFeedback(
        `Unable to send your message right now. Please email ${PROFILE.email} directly.`
      );
    }
  };

  return (
    <section id="contact" className="relative py-24 lg:py-32 border-t border-slate-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="08"
          eyebrow="Get In Touch"
          title="Let's Build Something Intelligent Together."
          description="Interested in Generative AI, Agentic AI, LLM applications and innovative engineering opportunities? Let's connect."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Contact details */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-5"
          >
            <div className="rounded-2xl border border-slate-800/90 bg-surface/60 p-6 space-y-5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-start gap-4 rounded-xl border border-slate-800 bg-obsidian/60 p-4 hover:border-electric/50 transition-colors"
              >
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-electric/35 bg-electric/10 text-electric-bright">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                    Email
                  </div>
                  <div className="mt-0.5 text-sm font-medium text-ink break-all">
                    {PROFILE.email}
                  </div>
                </div>
              </a>

              <div className="flex items-start gap-4 rounded-xl border border-slate-800 bg-obsidian/60 p-4">
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-cyan/35 bg-cyan/10 text-cyan">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                    Location
                  </div>
                  <div className="mt-0.5 text-sm font-medium text-ink">
                    {PROFILE.location}
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-800/80">
                <div className="font-mono text-[11px] uppercase tracking-wider text-ink-muted mb-3">
                  Connect Directly
                </div>
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={PROFILE.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-700/70 bg-obsidian/70 px-3.5 py-2 text-xs font-medium text-ink-secondary hover:text-ink hover:border-electric/50 transition-colors"
                  >
                    <LinkedInIcon className="w-4 h-4 text-electric-bright" />
                    LinkedIn
                  </a>
                  <a
                    href={PROFILE.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-700/70 bg-obsidian/70 px-3.5 py-2 text-xs font-medium text-ink-secondary hover:text-ink hover:border-electric/50 transition-colors"
                  >
                    <GitHubIcon className="w-4 h-4 text-ink" />
                    GitHub
                  </a>
                  <a
                    href={PROFILE.links.huggingface}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-700/70 bg-obsidian/70 px-3.5 py-2 text-xs font-medium text-ink-secondary hover:text-ink hover:border-violet/50 transition-colors"
                  >
                    <HuggingFaceIcon className="w-4 h-4 text-violet-bright" />
                    Hugging Face
                  </a>
                </div>
              </div>
            </div>

            {!isConfigured && (
              <div className="rounded-xl border border-amber-500/25 bg-amber-500/5 p-4 text-xs text-ink-secondary leading-relaxed">
                <div className="flex items-center gap-2 font-mono text-amber-300 mb-1.5">
                  <Settings2 className="w-4 h-4" />
                  <span>Contact Form Setup Required</span>
                </div>
                <p>
                  Configure <code className="text-ink">VITE_FORMSPREE_ENDPOINT</code> or EmailJS
                  keys in <code className="text-ink">.env</code> (see{' '}
                  <code className="text-ink">.env.example</code>). Until then, submitting opens a
                  pre-filled email fallback to {PROFILE.email}.
                </p>
              </div>
            )}
          </motion.div>

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7 rounded-2xl border border-slate-800/90 bg-surface/60 p-6 sm:p-8 space-y-5"
          >
            {/* Honeypot spam protection */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="companyWebsite">Leave this field empty</label>
              <input
                id="companyWebsite"
                name="companyWebsite"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={form.companyWebsite}
                onChange={(e) => setForm({ ...form, companyWebsite: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="name" className="block text-xs font-mono text-ink-secondary mb-2">
                  Name *
                </label>
                <input
                  id="name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your full name"
                  className="w-full rounded-xl border border-slate-700/80 bg-obsidian/80 px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-electric transition-colors"
                />
                {errors.name && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="block text-xs font-mono text-ink-secondary mb-2">
                  Email *
                </label>
                <input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@company.com"
                  className="w-full rounded-xl border border-slate-700/80 bg-obsidian/80 px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-electric transition-colors"
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="subject" className="block text-xs font-mono text-ink-secondary mb-2">
                Subject *
              </label>
              <input
                id="subject"
                type="text"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="Generative AI role / Collaboration / Project inquiry"
                className="w-full rounded-xl border border-slate-700/80 bg-obsidian/80 px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-electric transition-colors"
              />
              {errors.subject && (
                <p className="mt-1.5 text-xs text-rose-400">{errors.subject}</p>
              )}
            </div>

            <div>
              <label htmlFor="message" className="block text-xs font-mono text-ink-secondary mb-2">
                Message *
              </label>
              <textarea
                id="message"
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about the opportunity, problem, or system you're building..."
                className="w-full resize-none rounded-xl border border-slate-700/80 bg-obsidian/80 px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-electric transition-colors"
              />
              {errors.message && (
                <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>
              )}
            </div>

            {feedback && (
              <div
                role="status"
                className={`flex items-start gap-2.5 rounded-xl border p-3.5 text-sm ${
                  status === 'success'
                    ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-200'
                    : 'border-amber-500/35 bg-amber-500/10 text-amber-200'
                }`}
              >
                {status === 'success' ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                )}
                <span>{feedback}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-electric px-6 py-3 text-sm font-semibold text-white shadow-glow-blue hover:bg-electric-bright disabled:opacity-60 transition-colors"
            >
              <Send className="w-4 h-4" />
              {status === 'submitting'
                ? 'Sending...'
                : isConfigured
                ? 'Send Message'
                : 'Open Email Fallback'}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
