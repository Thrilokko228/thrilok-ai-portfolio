import { motion } from 'framer-motion';

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  align = 'left',
}: SectionHeadingProps) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`max-w-2xl mb-14 ${alignment}`}
    >
      <div
        className={`inline-flex items-center gap-2.5 mb-4 font-mono text-xs uppercase tracking-[0.2em] text-electric-bright ${
          align === 'center' ? 'justify-center' : ''
        }`}
      >
        <span className="text-violet-bright">{index}</span>
        <span className="w-6 h-px bg-electric/40" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-tight text-ink leading-[1.12]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base sm:text-lg text-ink-secondary leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
}
