'use client';

import { useRef, useState, type KeyboardEvent } from 'react';
import { motion } from 'motion/react';
import { RotateCcw, Sparkles } from 'lucide-react';
import { INITIAL_STICKERS } from '@app/data/profile';

type OffsetMap = Record<string, { dx: number; dy: number }>;

const KEYBOARD_STEP = 16;

export function StickerBoard() {
  const boardRef = useRef<HTMLDivElement>(null);
  const [resetKey, setResetKey] = useState(0);
  const [offsets, setOffsets] = useState<OffsetMap>({});

  const handleReset = () => {
    setOffsets({});
    setResetKey((count) => count + 1);
  };

  const handleKeyDown = (
    event: KeyboardEvent<HTMLDivElement>,
    id: string,
    baseX: number,
    baseY: number,
  ) => {
    let stepX = 0;
    let stepY = 0;
    if (event.key === 'ArrowLeft') stepX = -KEYBOARD_STEP;
    else if (event.key === 'ArrowRight') stepX = KEYBOARD_STEP;
    else if (event.key === 'ArrowUp') stepY = -KEYBOARD_STEP;
    else if (event.key === 'ArrowDown') stepY = KEYBOARD_STEP;
    else return;

    event.preventDefault();
    const board = boardRef.current;
    const maxX = board ? Math.max(0, board.clientWidth - 110) : 220;
    const maxY = board ? Math.max(0, board.clientHeight - 44) : 220;

    setOffsets((prev) => {
      const current = prev[id] ?? { dx: 0, dy: 0 };
      const nextX = Math.min(maxX, Math.max(0, baseX + current.dx + stepX));
      const nextY = Math.min(maxY, Math.max(0, baseY + current.dy + stepY));
      return {
        ...prev,
        [id]: { dx: nextX - baseX, dy: nextY - baseY },
      };
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, rotate: 1.5 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ type: 'spring', stiffness: 200, damping: 22, delay: 0.15 }}
      className='tactile-card relative flex h-[320px] w-full flex-col overflow-hidden rounded-3xl p-4 sm:h-[340px]'
    >
      <div className='mb-2 flex items-center justify-between'>
        <span className='font-mono-label flex items-center gap-1.5 text-xs font-semibold tracking-wide uppercase opacity-75'>
          <Sparkles className='h-3.5 w-3.5' />
          Drag or arrow-move stickers
        </span>
        <motion.button
          type='button'
          whileHover={{ rotate: -25 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleReset}
          className='inline-flex cursor-pointer items-center gap-1 rounded-lg border-2 border-[var(--border)] bg-[var(--bg)] px-2 py-1 text-xs font-semibold'
          aria-label='Reset sticker positions'
        >
          <RotateCcw className='h-3 w-3' />
          Reset
        </motion.button>
      </div>

      <div
        ref={boardRef}
        key={resetKey}
        className='relative flex-1 overflow-hidden rounded-2xl border-2 border-dashed border-[var(--border)]/35 bg-[var(--bg)]/70'
      >
        {INITIAL_STICKERS.map((sticker, index) => {
          const offset = offsets[sticker.id] ?? { dx: 0, dy: 0 };
          return (
            <motion.div
              key={sticker.id}
              role='button'
              tabIndex={0}
              aria-label={`${sticker.label} sticker. Use arrow keys or drag to move.`}
              onKeyDown={(event) =>
                handleKeyDown(event, sticker.id, sticker.x, sticker.y)
              }
              drag
              dragConstraints={boardRef}
              dragElastic={0.18}
              dragMomentum
              initial={{
                opacity: 0,
                scale: 0.7,
                x: sticker.x,
                y: sticker.y,
                rotate: sticker.rotate,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                x: sticker.x + offset.dx,
                y: sticker.y + offset.dy,
                rotate: sticker.rotate,
              }}
              transition={{
                type: 'spring',
                stiffness: 260,
                damping: 20,
                delay: 0.2 + index * 0.05,
              }}
              whileHover={{ scale: 1.07, zIndex: 20 }}
              whileDrag={{ scale: 1.12, rotate: 0, zIndex: 30 }}
              style={{ backgroundColor: sticker.color }}
              className='tactile-pill font-display absolute cursor-grab rounded-full px-3.5 py-1.5 text-sm font-bold text-neutral-900 select-none focus-visible:ring-2 focus-visible:ring-[var(--ink)] focus-visible:ring-offset-2 focus-visible:outline-none active:cursor-grabbing'
            >
              {sticker.label}
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
