import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface SectionHeadProps {
  eyebrow: string;
  title: string;
  children?: ReactNode;
  className?: string;
}

export function SectionHead({ eyebrow, title, children, className }: SectionHeadProps) {
  return (
    <div className={cn('mb-12 max-w-[640px]', className)}>
      <p className="font-mono text-[12.5px] uppercase tracking-[0.12em] text-violet-deep">{eyebrow}</p>
      <h2 className="mt-3 text-[clamp(1.9rem,3.6vw,2.9rem)] font-extrabold">{title}</h2>
      {children && <p className="mt-3.5 text-[1.06rem] text-ink-2">{children}</p>}
    </div>
  );
}
