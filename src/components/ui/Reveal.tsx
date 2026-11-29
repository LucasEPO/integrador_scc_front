'use client';

import type { ElementType, ReactNode } from 'react';
import { useReveal } from '@/hooks/useReveal';
import { cn } from '@/lib/cn';

interface RevealProps {
  as?: 'div' | 'article' | 'section' | 'ol' | 'ul' | 'p';
  delay?: number;
  className?: string;
  children: ReactNode;
}

export function Reveal({ as = 'div', delay = 0, className, children }: RevealProps) {
  const { ref, pre } = useReveal<HTMLElement>();
  const Tag = as as ElementType;

  return (
    <Tag
      ref={ref}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={cn(
        'transition duration-700 ease-out motion-reduce:transition-none',
        pre && 'translate-y-5.5 opacity-35 motion-reduce:translate-y-0 motion-reduce:opacity-100',
        className,
      )}
    >
      {children}
    </Tag>
  );
}
