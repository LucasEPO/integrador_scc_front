'use client';

import { useState } from 'react';
import { SectionHead } from '@/components/layout/SectionHead';
import { Reveal } from '@/components/ui/Reveal';
import { useContactIntent } from '@/context/ContactIntent';
import type { Billing, Plan } from '@/types';
import { BillingToggle } from './BillingToggle';
import { PlanCard } from './PlanCard';

export function Plans({ plans, demo }: { plans: Plan[]; demo: boolean }) {
  const [billing, setBilling] = useState<Billing>('mensal');
  const { choose } = useContactIntent();

  function onChoose(planId: string) {
    choose(planId, billing);
    document.getElementById('contato')?.scrollIntoView();
  }

  return (
    <section id="planos" className="scroll-mt-18 bg-mist py-[clamp(64px,9vw,112px)]">
      <div className="wrap">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
          <Reveal>
            <SectionHead eyebrow="Planos" title="Escolha o tamanho da sua operação" className="mb-0">
              Comece pequeno e mude de plano quando a equipe crescer.
            </SectionHead>
          </Reveal>
          <BillingToggle value={billing} onChange={setBilling} />
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,17rem),1fr))] gap-4.5">
          {plans.map((p, i) => (
            <PlanCard key={p.id} plan={p} billing={billing} index={i} onChoose={onChoose} />
          ))}
        </div>

        {demo && (
          <p className="mt-4.5 font-mono text-xs text-ink-2">
            Valores de exemplo. Edite src/data/plans.sample.ts ou entregue os planos pelo back-end.
          </p>
        )}
      </div>
    </section>
  );
}
