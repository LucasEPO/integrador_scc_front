'use client';

import { useEffect, useRef } from 'react';
import { createTicketFlowScene } from '@/three/ticketFlowScene';

export default function HeroCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const hero = (canvas.closest('[data-hero]') as HTMLElement | null) ?? canvas.parentElement;
    if (!hero) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return createTicketFlowScene(canvas, hero, reduce);
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="block h-full w-full" />;
}
