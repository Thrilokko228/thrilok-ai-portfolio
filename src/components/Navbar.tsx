import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '@/data/portfolio';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import { LinkedInIcon } from './SocialIcons';

interface NavbarProps {
  onResumeClick: () => void;
}

export function Navbar({ onResumeClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrolled } = useScrollProgress();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });
  const activeId = useActiveSection(NAV_ITEMS.map((item) => item.id));

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled ? 'glass-nav py-3' : 'bg-transparent py-5'
      }`}
    >
      {/* Spring-smoothed GPU scroll progress bar */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-transparent overflow-hidden"
        aria-hidden="true"
      >
        <motion.div
          className="h-full origin-left bg-gradient-to-r from-electric via-cyan to-violet shadow-[0_0_12px_rgba(59,130,246,0.65)]"
          style={{ scaleX: smoothProgress }}
        />
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="group flex items-center gap-2 font-display text-sm sm:text-base font-bold tracking-[0.14em] text-ink"
        >
          <span className="h-2 w-2 rounded-full bg-electric shadow-[0_0_12px_rgba(59,130,246,0.9)] transition-transform group-hover:scale-125" />
          <span>{PROFILE.logo}</span>
        </a>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1 rounded-full border border-slate-800/80 bg-midnight/70 px-2 py-1.5 backdrop-blur-md"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  isActive ? 'text-ink' : 'text-ink-secondary hover:text-ink'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full border border-electric/35 bg-electric/15"
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="hidden lg:flex items-center gap-2.5">
          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-surface/70 text-ink-secondary hover:border-electric/50 hover:text-electric-bright transition-colors"
          >
            <LinkedInIcon className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={onResumeClick}
            className="inline-flex items-center gap-2 rounded-lg border border-electric/45 bg-electric/15 px-3.5 py-2 text-xs font-medium text-ink hover:bg-electric/25 transition-colors"
          >
            <Download className="w-3.5 h-3.5 text-electric-bright" />
            Resume
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-surface/80 text-ink"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24 }}
            className="lg:hidden overflow-hidden border-t border-slate-800/80 bg-midnight/95 backdrop-blur-xl"
          >
            <div className="space-y-1 px-4 py-4">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`block rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-electric/15 text-electric-bright border border-electric/30'
                        : 'text-ink-secondary hover:bg-surface hover:text-ink'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}

              <div className="mt-4 flex items-center gap-3 pt-3 border-t border-slate-800/80">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onResumeClick();
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-electric px-4 py-2.5 text-sm font-medium text-white hover:bg-electric-bright transition-colors"
                >
                  <Download className="w-4 h-4" />
                  Download Resume
                </button>
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 bg-surface text-ink-secondary hover:text-ink"
                >
                  <LinkedInIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
