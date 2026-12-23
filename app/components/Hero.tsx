'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Hand, MapPin } from 'lucide-react';
import { SOCIAL_LINKS } from '@app/data/profile';
import { MagneticLink } from '@app/components/MagneticButton';
import { GitHubIcon, LinkedInIcon } from '@app/components/SocialIcons';
import { StickerBoard } from '@app/components/StickerBoard';

type BurstParticle = {
  id: number;
  dx: number;
  dy: number;
  color: string;
  rotate: number;
};

const BURST_COLORS = ['#FFD23F', '#FF6B6B', '#4ECDC4', '#C4B5FD', '#86EFAC'];

export function Hero() {
  const [waves, setWaves] = useState(0);
  const [particles, setParticles] = useState<BurstParticle[]>([]);

  const handleWave = () => {
    setWaves((count) => count + 1);
    const seed = Date.now();
    const nextParticles: BurstParticle[] = Array.from(
      { length: 10 },
      (_, i) => {
        const angle = (Math.PI * 2 * i) / 10 + (i % 2 === 0 ? 0.15 : -0.15);
        const distance = 48 + (i % 3) * 18;
        return {
          id: seed + i,
          dx: Math.cos(angle) * distance,
          dy: Math.sin(angle) * distance - 12,
          color: BURST_COLORS[i % BURST_COLORS.length],
          rotate: (i % 2 === 0 ? 1 : -1) * (40 + i * 18),
        };
      },
    );
    setParticles(nextParticles);
  };

  return (
    <section
      id='top'
      className='mx-auto grid max-w-5xl grid-cols-1 items-center gap-10 px-4 pt-12 pb-16 sm:px-6 lg:grid-cols-12 lg:pt-20'
    >
      <div className='lg:col-span-7'>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 24 }}
          className='tactile-pill mb-6 inline-flex items-center gap-2 rounded-full bg-[var(--surface)] px-3.5 py-1.5 text-xs font-semibold sm:text-sm'
        >
          <span className='relative flex h-2.5 w-2.5'>
            <span className='absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75' />
            <span className='relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500' />
          </span>
          <MapPin className='h-3.5 w-3.5 opacity-70' />
          <span>Bay Area · Forward Deployed Engineer @ Vivere</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            type: 'spring',
            stiffness: 220,
            damping: 22,
            delay: 0.06,
          }}
          className='font-display text-4xl leading-[1.06] font-extrabold tracking-tight sm:text-6xl'
        >
          Hey, I&apos;m{' '}
          <span className='relative inline-block'>
            <span className='relative z-10'>Isai Lopez Rodas</span>
            <svg
              aria-hidden='true'
              viewBox='0 0 320 18'
              fill='none'
              className='absolute -bottom-1.5 left-0 h-4 w-full'
              preserveAspectRatio='none'
            >
              <motion.path
                d='M4 12 C 75 4, 185 16, 316 7'
                stroke='var(--accent)'
                strokeWidth='10'
                strokeLinecap='round'
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.75, delay: 0.35, ease: 'easeOut' }}
              />
            </svg>
          </span>
          .
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            type: 'spring',
            stiffness: 220,
            damping: 24,
            delay: 0.14,
          }}
          className='mt-6 max-w-xl text-base leading-relaxed text-[var(--muted)] sm:text-lg'
        >
          Software engineer who loves shipping tactile frontend interfaces,
          type-safe SDKs, and full-stack products that feel effortless to use.
          Previously Senior SWE at Jane Technologies and Carbon Five.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            type: 'spring',
            stiffness: 220,
            damping: 24,
            delay: 0.22,
          }}
          className='mt-8 flex flex-wrap items-center gap-3.5'
        >
          <MagneticLink
            href={SOCIAL_LINKS.github}
            external
            className='tactile-pill font-display relative inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-bold text-neutral-900'
            ariaLabel='Isai Lopez Rodas on GitHub'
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
            ariaLabel='Isai Lopez Rodas on LinkedIn'
          >
            <LinkedInIcon className='h-4 w-4' />
            LinkedIn
            <ArrowUpRight className='h-4 w-4' />
          </MagneticLink>

          <div className='relative'>
            <motion.button
              type='button'
              onClick={handleWave}
              whileHover={{ scale: 1.04, rotate: -2 }}
              whileTap={{ scale: 0.92, rotate: 6 }}
              className='tactile-pill font-display inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-[var(--surface-alt)] px-4 py-3 text-sm font-bold text-neutral-900 dark:text-[var(--ink)]'
            >
              <Hand className='h-4 w-4' />
              {waves === 0 ? 'Say hi' : `Hi! ×${waves}`}
            </motion.button>

            <AnimatePresence>
              {particles.map((particle) => (
                <motion.span
                  key={particle.id}
                  aria-hidden='true'
                  initial={{ opacity: 1, x: 0, y: 0, scale: 0.6, rotate: 0 }}
                  animate={{
                    opacity: 0,
                    x: particle.dx,
                    y: particle.dy,
                    scale: 1.15,
                    rotate: particle.rotate,
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.65, ease: 'easeOut' }}
                  style={{ backgroundColor: particle.color }}
                  className='pointer-events-none absolute top-1/2 left-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-sm border border-neutral-900'
                />
              ))}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      <div className='lg:col-span-5'>
        <StickerBoard />
      </div>
    </section>
  );
}
