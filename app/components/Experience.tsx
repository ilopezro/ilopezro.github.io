'use client';

import { useRef, useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { EXPERIENCE } from '@app/data/profile';

export function Experience() {
  const [selectedId, setSelectedId] = useState(EXPERIENCE[0].id);
  const tabListRef = useRef<Array<HTMLButtonElement | null>>([]);
  const current =
    EXPERIENCE.find((item) => item.id === selectedId) ?? EXPERIENCE[0];

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (index + 1) % EXPERIENCE.length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (index - 1 + EXPERIENCE.length) % EXPERIENCE.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = EXPERIENCE.length - 1;
    }
    if (nextIndex === null) return;

    event.preventDefault();
    setSelectedId(EXPERIENCE[nextIndex].id);
    tabListRef.current[nextIndex]?.focus();
  };

  return (
    <section
      id='experience'
      className='mx-auto max-w-5xl scroll-mt-28 px-4 py-14 sm:px-6'
    >
      <div className='mb-8 flex flex-wrap items-end justify-between gap-4'>
        <div>
          <span className='font-mono-label text-xs font-bold tracking-widest uppercase opacity-70'>
            01 / Career
          </span>
          <h2 className='font-display mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl'>
            Where I&apos;ve built things
          </h2>
        </div>
        <p className='max-w-sm text-sm text-[var(--muted)]'>
          Click through each chapter — from hackathons at UC Santa Cruz to SDKs,
          mobile apps, and forward-deployed engineering.
        </p>
      </div>

      <div className='grid grid-cols-1 gap-6 lg:grid-cols-12'>
        <div
          role='tablist'
          aria-label='Work experience'
          className='flex flex-row gap-2.5 overflow-x-auto pb-2 lg:col-span-4 lg:flex-col lg:overflow-visible lg:pb-0'
        >
          {EXPERIENCE.map((item, index) => {
            const active = item.id === current.id;
            return (
              <button
                key={item.id}
                ref={(el) => {
                  tabListRef.current[index] = el;
                }}
                id={`experience-tab-${item.id}`}
                type='button'
                role='tab'
                tabIndex={active ? 0 : -1}
                aria-selected={active}
                aria-controls={`experience-panel-${item.id}`}
                onClick={() => setSelectedId(item.id)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className='relative shrink-0 cursor-pointer rounded-2xl px-4 py-3.5 text-left transition-transform focus-visible:ring-2 focus-visible:ring-[var(--ink)] focus-visible:ring-offset-2 focus-visible:outline-none active:scale-[0.98]'
              >
                {active && (
                  <motion.span
                    layoutId='active-experience-tab'
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    style={{ backgroundColor: item.accentVar }}
                    className='tactile-pill absolute inset-0 rounded-2xl'
                  />
                )}
                <span
                  className={`relative z-10 block ${
                    active ? 'text-neutral-900' : 'text-[var(--ink)]'
                  }`}
                >
                  <span className='font-display block text-base font-bold'>
                    {item.company}
                  </span>
                  <span
                    className={`font-mono-label mt-0.5 block text-xs ${
                      active ? 'text-neutral-800' : 'text-[var(--muted)]'
                    }`}
                  >
                    {item.period}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <div className='lg:col-span-8'>
          <AnimatePresence mode='wait'>
            <motion.article
              key={current.id}
              id={`experience-panel-${current.id}`}
              role='tabpanel'
              aria-labelledby={`experience-tab-${current.id}`}
              tabIndex={0}
              initial={{ opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 300, damping: 26 }}
              className='tactile-card rounded-3xl p-6 sm:p-8'
            >
              <div className='flex flex-wrap items-start justify-between gap-3'>
                <div>
                  <div className='flex items-center gap-2 text-sm font-semibold text-[var(--muted)]'>
                    <Briefcase className='h-4 w-4' />
                    <span>{current.company}</span>
                  </div>
                  <h3 className='font-display mt-1 text-2xl font-extrabold sm:text-3xl'>
                    {current.role}
                  </h3>
                </div>
                <div className='font-mono-label flex flex-col items-start gap-1 text-xs text-[var(--muted)] sm:items-end'>
                  <span className='inline-flex items-center gap-1.5'>
                    <Calendar className='h-3.5 w-3.5' />
                    {current.period}
                  </span>
                  <span className='inline-flex items-center gap-1.5'>
                    <MapPin className='h-3.5 w-3.5' />
                    {current.location}
                  </span>
                </div>
              </div>

              <div className='mt-5 flex flex-wrap gap-2'>
                {current.metrics.map((metric, idx) => (
                  <motion.span
                    key={metric}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      type: 'spring',
                      stiffness: 380,
                      damping: 22,
                      delay: idx * 0.04,
                    }}
                    style={{ backgroundColor: current.accentVar }}
                    className='font-mono-label rounded-full border-2 border-[var(--border)] px-3 py-1 text-xs font-bold text-neutral-900'
                  >
                    {metric}
                  </motion.span>
                ))}
              </div>

              <p className='mt-5 text-base leading-relaxed text-[var(--muted)]'>
                {current.summary}
              </p>

              <ul className='mt-5 space-y-3'>
                {current.highlights.map((bullet) => (
                  <li
                    key={bullet}
                    className='flex items-start gap-3 text-sm leading-relaxed sm:text-base'
                  >
                    <span
                      aria-hidden='true'
                      style={{ backgroundColor: current.accentVar }}
                      className='mt-2 h-2.5 w-2.5 shrink-0 rounded-full border border-neutral-900'
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className='mt-6 flex flex-wrap gap-2 border-t-2 border-dashed border-[var(--border)]/20 pt-5'>
                {current.tags.map((tag) => (
                  <span
                    key={tag}
                    className='font-mono-label rounded-lg border border-[var(--border)]/40 bg-[var(--bg)] px-2.5 py-1 text-xs font-semibold'
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
