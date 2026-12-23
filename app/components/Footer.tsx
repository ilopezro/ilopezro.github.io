'use client';

import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { SOCIAL_LINKS } from '@app/data/profile';
import { MagneticLink } from '@app/components/MagneticButton';
import { GitHubIcon, LinkedInIcon } from '@app/components/SocialIcons';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer
      id='connect'
      className='mx-auto max-w-5xl scroll-mt-28 px-4 pt-12 pb-20 sm:px-6'
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ type: 'spring', stiffness: 220, damping: 24 }}
        style={{ backgroundColor: 'var(--surface-alt)' }}
        className='tactile-card flex flex-col items-start justify-between gap-6 rounded-3xl p-8 sm:flex-row sm:items-center sm:p-10'
      >
        <div>
          <span className='font-mono-label text-xs font-bold tracking-widest uppercase opacity-75'>
            04 / Say Hello
          </span>
          <h2 className='font-display mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl'>
            Let&apos;s connect
          </h2>
          <p className='mt-2 max-w-md text-sm leading-relaxed text-[var(--muted)] sm:text-base'>
            Find me on GitHub or LinkedIn if you want to chat about engineering,
            developer tooling, or frontend craft.
          </p>
        </div>

        <div className='flex flex-wrap gap-3'>
          <MagneticLink
            href={SOCIAL_LINKS.github}
            external
            className='tactile-pill font-display relative inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-bold text-neutral-900'
            ariaLabel='Visit Isai on GitHub'
          >
            <span
              className='absolute inset-0 -z-10 rounded-[14px]'
              style={{ backgroundColor: 'var(--accent)' }}
            />
            <GitHubIcon className='h-4 w-4' />
            GitHub
            <ArrowUpRight className='h-4 w-4' />
          </MagneticLink>

          <MagneticLink
            href={SOCIAL_LINKS.linkedin}
            external
            className='tactile-pill font-display inline-flex items-center gap-2 rounded-2xl bg-[var(--surface)] px-5 py-3 text-sm font-bold'
            ariaLabel='Visit Isai on LinkedIn'
          >
            <LinkedInIcon className='h-4 w-4' />
            LinkedIn
            <ArrowUpRight className='h-4 w-4' />
          </MagneticLink>
        </div>
      </motion.div>

      <div className='font-mono-label mt-8 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--muted)]'>
        <span>© {CURRENT_YEAR} Isai Lopez Rodas</span>
        <span>Built with React, Next.js, Tailwind &amp; Motion</span>
      </div>
    </footer>
  );
}
