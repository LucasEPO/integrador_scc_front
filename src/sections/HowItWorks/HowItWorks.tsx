'use client';

import { useEffect, useRef, useState } from 'react';
import { SectionHead } from '@/components/layout/SectionHead';
import { Chip, type ChipTone } from '@/components/ui/Chip';
import { Reveal } from '@/components/ui/Reveal';
import { cn } from '@/lib/cn';

type Step = 1 | 2 | 3;

const STEPS: { n: Step; label: string; tone: ChipTone; title: string; text: string }[] = [
  {
    n: 1,
    label: 'Aberto',
    tone: 'open',
    title: 'O cliente descreve o problema uma vez',
    text: 'O chamado entra por formulário já com título, prioridade e quem pediu. Nada de procurar a informação em conversas soltas.',
  },
  {
    n: 2,
    label: 'Em andamento',
    tone: 'doing',
    title: 'Alguém assume e todos veem quem',
    text: 'Cada chamado tem um responsável e uma fila. A equipe sabe o que está parado, o que está andando e o que está perto do prazo.',
  },
  {
    n: 3,
    label: 'Resolvido',
    tone: 'done',
    title: 'Encerra com histórico e avaliação',
    text: 'Ao fechar, o cliente avalia o atendimento. O histórico completo fica guardado para consulta e para os relatórios.',
  },
];

const PROGRESS: Record<Step, string> = { 1: '20%', 2: '62%', 3: '100%' };

export function HowItWorks() {
  const [step, setStep] = useState<Step>(1);
  const stepsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = stepsRef.current;
    if (!root) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setStep(Number((e.target as HTMLElement).dataset.step) as Step);
        }
      },
      { rootMargin: '-42% 0px -42% 0px' },
    );
    root.querySelectorAll<HTMLElement>('[data-step]').forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  const current = STEPS[step - 1];

  return (
    <section id="como" className="scroll-mt-18 bg-mist py-[clamp(64px,9vw,112px)]">
      <div className="wrap">
        <Reveal>
          <SectionHead eyebrow="Como funciona" title="Acompanhe um chamado do começo ao fim">
            Role a página e veja o mesmo chamado mudar de estado, como acontece no dia a dia da sua equipe.
          </SectionHead>
        </Reveal>

        <div className="grid items-start gap-0 min-[900px]:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] min-[900px]:gap-14">
          <div className="sticky top-18 z-5 bg-mist py-3 min-[900px]:top-24 min-[900px]:bg-transparent min-[900px]:py-0">
            <article
              aria-live="polite"
              className="rounded-[18px] border border-line bg-white p-4.5 shadow-card min-[900px]:p-6.5"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[13px] font-medium text-ink-2">SCC-0142</span>
                <Chip tone={current.tone}>{current.label}</Chip>
              </div>
              <h3 className="mb-3.5 mt-3 text-[1.2rem] min-[900px]:mb-1.5 min-[900px]:mt-4.5 min-[900px]:text-[1.45rem]">
                Impressora fiscal sem comunicação
              </h3>
              <p className="hidden text-[.92rem] text-ink-2 min-[900px]:block">
                Aberto por Marina · Loja Centro · Prioridade alta
              </p>

              <ol className="my-5.5 hidden min-[900px]:block">
                <TimelineItem title="Chamado aberto" meta="14:02 · via formulário" />
                <TimelineItem title="Assumido por Rafael" meta="14:09 · fila Suporte" dim={step < 2} />
                <TimelineItem title="Resolvido e avaliado" meta="14:41 · nota 5" dim={step < 3} last />
              </ol>

              <div aria-hidden="true" className="h-1.5 overflow-hidden rounded-md bg-lilac">
                <span
                  className={cn(
                    'block h-full rounded-md transition-[width,background-color] duration-700 motion-reduce:transition-none',
                    step === 3 ? 'bg-ok' : 'bg-violet',
                  )}
                  style={{ width: PROGRESS[step] }}
                />
              </div>
            </article>
          </div>

          <div ref={stepsRef}>
            {STEPS.map((s) => (
              <div
                key={s.n}
                data-step={s.n}
                className={cn(
                  'flex min-h-[44vh] flex-col justify-center gap-2.5 py-6 transition-opacity duration-500 motion-reduce:transition-none min-[900px]:min-h-[56vh]',
                  step === s.n ? 'opacity-100' : 'opacity-45',
                )}
              >
                <span className="font-mono text-[12.5px] uppercase tracking-widest text-violet-deep">
                  {s.label}
                </span>
                <h3 className="text-[clamp(1.45rem,2.4vw,1.95rem)]">{s.title}</h3>
                <p className="max-w-[44ch] text-ink-2">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineItem({
  title,
  meta,
  dim = false,
  last = false,
}: {
  title: string;
  meta: string;
  dim?: boolean;
  last?: boolean;
}) {
  return (
    <li
      className={cn(
        "relative flex gap-3.5 pb-5 transition-opacity duration-500 motion-reduce:transition-none before:absolute before:-bottom-0.75 before:left-1.25 before:top-4.5 before:w-px before:bg-line before:content-['']",
        dim && 'opacity-30',
        last && 'pb-0 before:hidden',
      )}
    >
      <i className="relative z-1 mt-1.75 size-2.75 flex-none rounded-full bg-violet" />
      <div>
        <b className="block text-[.98rem]">{title}</b>
        <span className="font-mono text-[12.5px] font-medium text-ink-2">{meta}</span>
      </div>
    </li>
  );
}
