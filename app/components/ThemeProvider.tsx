'use client';

import {
  createContext,
  use,
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren,
} from 'react';
import { MotionConfig } from 'motion/react';
import type { VibeId } from '@app/data/profile';

type ThemeContextValue = {
  vibe: VibeId;
  setVibe: (vibe: VibeId) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: PropsWithChildren) {
  const [vibe, setVibe] = useState<VibeId>('sunshine');

  useEffect(() => {
    document.documentElement.dataset.vibe = vibe;
  }, [vibe]);

  const value = useMemo(() => ({ vibe, setVibe }), [vibe]);

  return (
    <MotionConfig reducedMotion='user'>
      <ThemeContext value={value}>{children}</ThemeContext>
    </MotionConfig>
  );
}

export function useVibe() {
  const ctx = use(ThemeContext);
  if (!ctx) {
    throw new Error('useVibe must be used within ThemeProvider');
  }
  return ctx;
}
