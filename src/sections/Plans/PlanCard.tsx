import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { cn } from '@/lib/cn';
import { formatBRL } from '@/lib/format';
import type { Billing, Plan } from '@/types';

interface PlanCardProps {
  plan: Plan;
  billing: Billing;
  index: number;
  onChoose: (planId: string) => void;
}

export function PlanCard({ plan, billing, index, onChoose }: PlanCardProps) {
  const onRequest = plan.monthly === null;
  const price = onRequest ? 0 : billing === 'anual' ? Math.round(plan.monthly! * 0.8) : plan.monthly!;

  return (
    <Reveal delay={index * 70} className="h-full">
      <article
        className={cn(
          'flex h-full flex-col gap-4.5rounded-[18px] bg-white p-7.5',
          plan.highlight ? 'border-2 border-violet shadow-card' : 'border border-line',
        )}
      >
        <span
          className={cn(
            'font-mono text-xs uppercase tracking-widest',
            plan.highlight ? 'text-violet-deep' : 'text-ink-2',
          )}
        >
          {plan.tag}
        </span>
        <h3 className="text-[1.6rem]">{plan.name}</h3>

        <div className="font-display text-[2.9rem] font-extrabold leading-none tracking-[-0.03em] tabular-nums">
          {onRequest ? (
            <span className="text-[2rem]">Sob consulta</span>
          ) : (
            <>
              {formatBRL(price)}
              <small className="ml-1 font-sans text-[.95rem] font-medium tracking-normal text-ink-2">/mês</small>
            </>
          )}
        </div>
        <p className="-mt-2.5 min-h-[1.4em] text-[.9rem] text-ink-2">
          {onRequest
            ? 'Valor conforme o tamanho da operação'
            : billing === 'anual'
              ? 'Cobrado uma vez por ano'
              : 'Cobrado todo mês'}
        </p>

        <ul className="grid flex-1 content-start gap-2.5">
          {plan.features.map((f) => (
            <li
              key={f}
              className="relative pl-6.5 text-[.98rem] before:absolute before:left-0.5 before:top-[.48em] before:h-1.5 before:w-2.75 before:-rotate-45 before:border-b-2 before:border-l-2 before:border-violet before:content-['']"
            >
              {f}
            </li>
          ))}
        </ul>

        <Button
          type="button"
          block
          variant={plan.highlight ? 'solid' : 'ghost'}
          onClick={() => onChoose(plan.id)}
        >
          {onRequest ? 'Falar com vendas' : 'Quero este plano'}
        </Button>
      </article>
    </Reveal>
  );
}
