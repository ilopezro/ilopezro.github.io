'use client';

import { motion, useScroll, useSpring } from 'motion/react';
import { VIBES } from '@app/data/profile';
import { useVibe } from '@app/components/ThemeProvider';

const NAV_ITEMS = [
  { href: '#experience', label: 'Experience' },
  { href: '#playground', label: 'Craft Lab' },
  { href: '#story', label: 'Story' },
  { href: '#connect', label: 'Connect' },
];

export function Navbar() {
  const { vibe, setVibe } = useVibe();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <>
      <motion.div
        aria-hidden='true'
        style={{ scaleX, backgroundColor: 'var(--accent-2)' }}
        className='fixed inset-x-0 top-0 z-50 h-1.5 origin-left'
      />
      <header className='sticky top-4 z-40 mx-auto max-w-5xl px-4 sm:px-6'>
        <nav
          aria-label='Primary'
          className='tactile-card flex flex-wrap items-center justify-between gap-3 rounded-2xl px-4 py-2.5'
        >
          <motion.a
            href='#top'
            whileHover={{ rotate: -6, scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            className='flex items-center gap-2.5'
          >
            <span
              className='tactile-pill font-display inline-flex h-9 w-9 items-center justify-center rounded-xl text-sm font-extrabold text-neutral-900'
              style={{ backgroundColor: 'var(--accent)' }}
            >
              IL
            </span>
            <span className='font-display hidden text-base font-bold tracking-tight sm:inline'>
              isai lopez rodas
            </span>
          </motion.a>

          <ul className='hidden items-center gap-1 md:flex'>
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className='rounded-xl px-3 py-1.5 text-sm font-semibold transition-colors hover:bg-black/5 dark:hover:bg-white/10'
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div
            role='group'
            aria-label='Color theme'
            className='flex items-center gap-1 rounded-xl border-2 border-[var(--border)] bg-[var(--bg)] p-1'
          >
            {VIBES.map((option) => {
              const active = vibe === option.id;
              return (
                <button
                  key={option.id}
                  type='button'
                  onClick={() => setVibe(option.id)}
                  aria-label={`${option.label} theme`}
                  aria-pressed={active}
                  title={option.label}
                  className='relative flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg'
                >
                  {active && (
                    <motion.span
                      layoutId='active-vibe-pill'
                      transition={{
                        type: 'spring',
                        stiffness: 420,
                        damping: 30,
                      }}
                      className='absolute inset-0 rounded-lg border-2 border-[var(--border)]'
                      style={{ backgroundColor: 'var(--surface)' }}
                    />
                  )}
                  <span
                    className='relative z-10 h-3.5 w-3.5 rounded-full border border-neutral-900'
                    style={{ backgroundColor: option.swatch }}
                  />
                </button>
              );
            })}
          </div>
        </nav>
      </header>
    </>
  );
}
