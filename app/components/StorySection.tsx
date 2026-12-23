'use client';

import { motion } from 'motion/react';
import { Compass, Heart, GraduationCap } from 'lucide-react';

const STORY_CARDS = [
  {
    icon: Compass,
    title: 'How I like to work',
    body: 'I care most about tight collaboration across engineering, design, and product — turning ambiguous user problems into clean, maintainable software without over-engineering.',
    accent: 'var(--accent)',
  },
  {
    icon: GraduationCap,
    title: 'First-gen roots',
    body: 'UC Santa Cruz CS grad, first in my family to graduate college, Code2040 Fellow, and former CruzHacks Director of Engineering. Community and mentorship shaped my whole path.',
    accent: 'var(--accent-3)',
  },
  {
    icon: Heart,
    title: 'Full-stack with a frontend bias',
    body: 'Equally happy designing OpenAPI schemas for Go services or obsessing over spring curves, keyboard accessibility, and crisp visual details in React.',
    accent: 'var(--accent-2)',
  },
];

export function StorySection() {
  return (
    <section
      id='story'
      className='mx-auto max-w-5xl scroll-mt-28 px-4 py-14 sm:px-6'
    >
      <div className='mb-8'>
        <span className='font-mono-label text-xs font-bold tracking-widest uppercase opacity-70'>
          03 / Story
        </span>
        <h2 className='font-display mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl'>
          A bit about me
        </h2>
      </div>

      <div className='grid grid-cols-1 gap-6 md:grid-cols-3'>
        {STORY_CARDS.map((card, idx) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                type: 'spring',
                stiffness: 240,
                damping: 22,
                delay: idx * 0.08,
              }}
              whileHover={{ y: -4 }}
              className='tactile-card rounded-3xl p-6'
            >
              <span
                style={{ backgroundColor: card.accent }}
                className='tactile-pill inline-flex h-10 w-10 items-center justify-center rounded-xl text-neutral-900'
              >
                <Icon className='h-5 w-5' />
              </span>
              <h3 className='font-display mt-4 text-xl font-extrabold'>
                {card.title}
              </h3>
              <p className='mt-2 text-sm leading-relaxed text-[var(--muted)]'>
                {card.body}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
