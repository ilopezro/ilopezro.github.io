'use client';

import { useRef, useState, type KeyboardEvent, type RefObject } from 'react';
import { motion, useMotionValue } from 'motion/react';
import { RotateCcw, Sparkles } from 'lucide-react';
import { INITIAL_STICKERS, type StickerItem } from '@app/data/profile';

const KEYBOARD_STEP = 16;

type StickerProps = {
  sticker: StickerItem;
  index: number;
  boardRef: RefObject<HTMLDivElement | null>;
};

function Sticker({ sticker, index, boardRef }: StickerProps) {
  const x = useMotionValue(sticker.x);
  const y = useMotionValue(sticker.y);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    let stepX = 0;
    let stepY = 0;
    if (event.key === 'ArrowLeft') stepX = -KEYBOARD_STEP;
    else if (event.key === 'ArrowRight') stepX = KEYBOARD_STEP;
    else if (event.key === 'ArrowUp') stepY = -KEYBOARD_STEP;
    else if (event.key === 'ArrowDown') stepY = KEYBOARD_STEP;
    else return;

    event.preventDefault();
    const board = boardRef.current;
    const stickerWidth = event.currentTarget.offsetWidth;
    const stickerHeight = event.currentTarget.offsetHeight;
    const rad = (Math.abs(sticker.rotate) * Math.PI) / 180;
    const rotatedWidth =
      stickerWidth * Math.cos(rad) + stickerHeight * Math.sin(rad);
    const rotatedHeight =
      stickerWidth * Math.sin(rad) + stickerHeight * Math.cos(rad);
    const padX = Math.ceil((rotatedWidth - stickerWidth) / 2) + 6;
    const padY = Math.ceil((rotatedHeight - stickerHeight) / 2) + 6;
    const maxX = board
      ? Math.max(padX, board.clientWidth - stickerWidth - padX)
      : 220;
    const maxY = board
      ? Math.max(padY, board.clientHeight - stickerHeight - padY)
      : 220;

    if (stepX > 0) {
      x.set(Math.max(x.get(), Math.min(maxX, x.get() + stepX)));
    } else if (stepX < 0) {
      x.set(Math.min(x.get(), Math.max(padX, x.get() + stepX)));
    }
    if (stepY > 0) {
      y.set(Math.max(y.get(), Math.min(maxY, y.get() + stepY)));
    } else if (stepY < 0) {
      y.set(Math.min(y.get(), Math.max(padY, y.get() + stepY)));
    }
  };

  return (
    <motion.div
      role='button'
      tabIndex={0}
      aria-label={`${sticker.label} sticker. Use arrow keys or drag to move.`}
      onKeyDown={handleKeyDown}
      drag
      dragConstraints={boardRef}
      dragElastic={0.18}
      dragMomentum
      initial={{
        opacity: 0,
        scale: 0.7,
        rotate: sticker.rotate,
      }}
      animate={{
        opacity: 1,
        scale: 1,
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
      style={{ x, y, backgroundColor: sticker.color }}
      className='tactile-pill font-display absolute cursor-grab rounded-full px-2.5 py-1 text-xs font-bold whitespace-nowrap text-neutral-900 select-none focus-visible:ring-2 focus-visible:ring-[var(--ink)] focus-visible:ring-offset-2 focus-visible:outline-none active:cursor-grabbing sm:px-3.5 sm:py-1.5 sm:text-sm'
    >
      {sticker.label}
    </motion.div>
  );
}

export function StickerBoard() {
  const boardRef = useRef<HTMLDivElement>(null);
  const [resetKey, setResetKey] = useState(0);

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
          onClick={() => setResetKey((count) => count + 1)}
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
        {INITIAL_STICKERS.map((sticker, index) => (
          <Sticker
            key={sticker.id}
            sticker={sticker}
            index={index}
            boardRef={boardRef}
          />
        ))}
      </div>
    </motion.div>
  );
}
