'use client';

import { useRef, useState, type MouseEvent } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import { Layers, Shuffle, Sliders, Zap } from 'lucide-react';
import { STACK_ITEMS } from '@app/data/profile';

function TiltPhilosophyCard() {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(pointerY, [0, 1], [10, -10]), {
    stiffness: 240,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(pointerX, [0, 1], [-10, 10]), {
    stiffness: 240,
    damping: 22,
  });

  const handleMove = (event: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width);
    pointerY.set((event.clientY - rect.top) / rect.height);
  };

  const handleLeave = () => {
    pointerX.set(0.5);
    pointerY.set(0.5);
  };

  return (
    <div style={{ perspective: 900 }}>
      <motion.div
        ref={cardRef}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className='tactile-card flex h-full flex-col justify-between rounded-3xl p-6'
      >
        <div>
          <span
            style={{ backgroundColor: 'var(--accent-3)' }}
            className='tactile-pill inline-flex h-10 w-10 items-center justify-center rounded-xl text-neutral-900'
          >
            <Layers className='h-5 w-5' />
          </span>
          <h3 className='font-display mt-4 text-xl font-extrabold'>
            3D Tactile Surface
          </h3>
          <p className='mt-2 text-sm leading-relaxed text-[var(--muted)]'>
            Move your cursor across this card. Great frontend feels physical —
            fast response, crisp hierarchy, and zero jank.
          </p>
        </div>
        <div className='font-mono-label mt-6 rounded-xl border-2 border-dashed border-[var(--border)]/35 bg-[var(--bg)] px-3 py-2 text-xs font-semibold'>
          Type-safe end-to-end · Fast by default · Fun to use
        </div>
      </motion.div>
    </div>
  );
}

function SpringTunerCard() {
  const [stiffness, setStiffness] = useState(280);
  const [damping, setDamping] = useState(14);
  const [toggled, setToggled] = useState(false);

  return (
    <div className='tactile-card flex h-full flex-col justify-between rounded-3xl p-6'>
      <div>
        <span
          style={{ backgroundColor: 'var(--accent)' }}
          className='tactile-pill inline-flex h-10 w-10 items-center justify-center rounded-xl text-neutral-900'
        >
          <Sliders className='h-5 w-5' />
        </span>
        <h3 className='font-display mt-4 text-xl font-extrabold'>
          Spring Physics Tuner
        </h3>
        <p className='mt-1.5 text-sm text-[var(--muted)]'>
          Dial the spring feel, then tap the pill to bounce it across the track.
        </p>

        <button
          type='button'
          onClick={() => setToggled((prev) => !prev)}
          aria-label='Bounce spring demo'
          className='mt-4 flex h-14 w-full cursor-pointer items-center rounded-2xl border-2 border-[var(--border)] bg-[var(--bg)] p-1.5'
        >
          <motion.span
            layout
            transition={{ type: 'spring', stiffness, damping }}
            style={{ backgroundColor: 'var(--accent-2)' }}
            className={`tactile-pill font-mono-label flex h-9 items-center gap-1 rounded-xl px-3 text-xs font-bold text-neutral-900 ${
              toggled ? 'ml-auto' : 'mr-auto'
            }`}
          >
            <Zap className='h-3.5 w-3.5' />
            Bounce
          </motion.span>
        </button>
      </div>

      <div className='font-mono-label mt-5 space-y-2.5 text-xs'>
        <label className='block'>
          <span className='flex justify-between font-semibold'>
            <span>Stiffness</span>
            <span>{stiffness}</span>
          </span>
          <input
            type='range'
            min={80}
            max={600}
            value={stiffness}
            onChange={(e) => setStiffness(Number(e.target.value))}
            className='mt-1 w-full accent-neutral-900'
          />
        </label>
        <label className='block'>
          <span className='flex justify-between font-semibold'>
            <span>Damping</span>
            <span>{damping}</span>
          </span>
          <input
            type='range'
            min={4}
            max={40}
            value={damping}
            onChange={(e) => setDamping(Number(e.target.value))}
            className='mt-1 w-full accent-neutral-900'
          />
        </label>
      </div>
    </div>
  );
}

function StackShuffleCard() {
  const [items, setItems] = useState(STACK_ITEMS);

  const shuffleItems = () => {
    setItems((prev) => {
      const next = [...prev];
      for (let i = next.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [next[i], next[j]] = [next[j], next[i]];
      }
      return next;
    });
  };

  return (
    <div className='tactile-card flex h-full flex-col justify-between rounded-3xl p-6'>
      <div>
        <div className='flex items-center justify-between'>
          <span
            style={{ backgroundColor: 'var(--accent-2)' }}
            className='tactile-pill inline-flex h-10 w-10 items-center justify-center rounded-xl text-neutral-900'
          >
            <Shuffle className='h-5 w-5' />
          </span>
          <motion.button
            type='button'
            onClick={shuffleItems}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.92 }}
            className='tactile-pill font-mono-label cursor-pointer rounded-xl bg-[var(--bg)] px-3 py-1.5 text-xs font-bold'
          >
            Shuffle
          </motion.button>
        </div>

        <h3 className='font-display mt-4 text-xl font-extrabold'>
          Toolkit FLIP Layout
        </h3>
        <p className='mt-1.5 text-sm text-[var(--muted)]'>
          Hit shuffle to watch Motion smoothly recalculate every chip&apos;s
          position.
        </p>
      </div>

      <div className='mt-5 flex flex-wrap gap-2'>
        {items.map((item) => (
          <motion.span
            key={item.id}
            layout
            transition={{ type: 'spring', stiffness: 360, damping: 24 }}
            style={{ backgroundColor: item.tone }}
            className='font-mono-label rounded-full border-2 border-[var(--border)] px-3 py-1 text-xs font-bold text-neutral-900'
          >
            {item.name}
          </motion.span>
        ))}
      </div>
    </div>
  );
}

export function CraftLab() {
  return (
    <section
      id='playground'
      className='mx-auto max-w-5xl scroll-mt-28 px-4 py-14 sm:px-6'
    >
      <div className='mb-8 flex flex-wrap items-end justify-between gap-4'>
        <div>
          <span className='font-mono-label text-xs font-bold tracking-widest uppercase opacity-70'>
            02 / Craft Lab
          </span>
          <h2 className='font-display mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl'>
            Little interactive touches
          </h2>
        </div>
        <p className='max-w-sm text-sm text-[var(--muted)]'>
          A few live Motion experiments — because a frontend engineer&apos;s
          personal site should be fun to poke at.
        </p>
      </div>

      <div className='grid grid-cols-1 gap-6 md:grid-cols-3'>
        <TiltPhilosophyCard />
        <SpringTunerCard />
        <StackShuffleCard />
      </div>
    </section>
  );
}
