import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

export type ChipTone = 'open' | 'doing' | 'done';

const tones: Record<ChipTone, string> = {
  open: 'border border-line bg-paper text-ink-2',
  doing: 'bg-violet text-white',
  done: 'bg-ok-bg text-ok',
};

export function Chip({ tone, children }: { tone: ChipTone; children: ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.75 whitespace-nowrap rounded-full px-2.75 py-1.25 font-mono text-xs font-medium leading-[1.2] before:size-1.75 before:rounded-full before:bg-current before:content-['']",
        tones[tone],
      )}
    >
      {children}
    </span>
  );
}
