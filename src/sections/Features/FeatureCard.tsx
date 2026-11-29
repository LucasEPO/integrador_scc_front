'use client';

import type { PointerEvent } from 'react';
import { Reveal } from '@/components/ui/Reveal';
import type { Feature } from '@/data/features';

export function FeatureCard({ feature, index }: { feature: Feature; index: number }) {
  function onPointerMove(e: PointerEvent<HTMLElement>) {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  }

  return (
    <Reveal delay={(index % 3) * 70} className="h-full">
      <article
        onPointerMove={onPointerMove}
        className="group relative h-full overflow-hidden rounded-[14px] border border-line bg-white p-6.5 transition duration-300 hover:-translate-y-0.75 hover:border-violet motion-reduce:transition-none"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(260px_circle_at_var(--mx,50%)_var(--my,0%),#e9e0fd,transparent_70%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
        <div className="relative">
          <div className="mb-4.5 grid size-11 place-items-center rounded-[10px] bg-lilac">
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="size-5.5 fill-none stroke-violet-deep stroke-[1.8]"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {feature.icon.map((d) => (
                <path key={d} d={d} />
              ))}
            </svg>
          </div>
          <h3 className="mb-2 text-[1.2rem]">{feature.title}</h3>
          <p className="text-[.98rem] text-ink-2">{feature.text}</p>
        </div>
      </article>
    </Reveal>
  );
}
