import { cn } from '@/lib/cn';
import type { Billing } from '@/types';

const OPTIONS: { value: Billing; label: string }[] = [
  { value: 'mensal', label: 'Mensal' },
  { value: 'anual', label: 'Anual · 20% off' },
];

export function BillingToggle({ value, onChange }: { value: Billing; onChange: (b: Billing) => void }) {
  return (
    <div
      role="group"
      aria-label="Ciclo de cobrança"
      className="inline-flex gap-1 rounded-xl border border-line bg-white p-1"
    >
      {OPTIONS.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={value === o.value}
          onClick={() => onChange(o.value)}
          className={cn(
            'cursor-pointer rounded-[9px] px-4 py-2.25 text-sm font-bold transition-colors',
            value === o.value ? 'bg-violet text-white' : 'bg-transparent text-ink-2 hover:text-violet',
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
