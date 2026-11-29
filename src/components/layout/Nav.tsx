'use client';

import { useRef } from 'react';
import { ButtonLink } from '@/components/ui/Button';
import { useScrollProgress } from '@/hooks/useScrollProgress';

const LINKS = [
  { href: '#como', label: 'Como funciona' },
  { href: '#recursos', label: 'Recursos' },
  { href: '#planos', label: 'Planos' },
  { href: '#avaliacoes', label: 'Avaliações' },
];

export function Nav() {
  const ref = useRef<HTMLElement>(null);
  useScrollProgress(ref);

  return (
    <header
      ref={ref}
      className="sticky top-0 z-20 border-b border-line bg-white/90 backdrop-blur-[10px]"
    >
      <div className="wrap flex h-16 items-center justify-between gap-6">
        <a
          href="#topo"
          aria-label="SCC, início"
          className="flex items-center gap-2.5 font-display text-[22px] font-extrabold leading-none tracking-[-0.03em]"
        >
          <span
            aria-hidden="true"
            className="relative h-4.75 w-6.5 rounded-[5px] border-2 border-violet before:absolute before:left-0.75 before:top-0.75 before:h-0.75 before:w-2.5 before:rounded-sm before:bg-violet before:content-['']"
          />
          SCC
        </a>

        <nav aria-label="Seções" className="ml-auto hidden gap-6.5 text-[15px] min-[900px]:flex">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="text-ink-2 transition-colors hover:text-violet">
              {l.label}
            </a>
          ))}
        </nav>

        <ButtonLink href="#contato" size="sm">
          Contato
        </ButtonLink>
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-violet"
        style={{ transform: 'scaleX(var(--p, 0))' }}
      />
    </header>
  );
}
