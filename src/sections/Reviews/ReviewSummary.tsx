import { Stars } from '@/components/ui/Stars';
import type { Review } from '@/types';

export function ReviewSummary({ reviews }: { reviews: Review[] }) {
  const total = reviews.length;
  const counts = [0, 0, 0, 0, 0, 0];
  let sum = 0;
  for (const r of reviews) {
    const n = Math.max(1, Math.min(5, Math.round(r.rating)));
    counts[n]++;
    sum += n;
  }
  const avg = total ? sum / total : 0;

  return (
    <div className="mb-4.5 grid items-center gap-4.5 rounded-2xl bg-mist p-6 sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-7">
      <div>
        <div className="font-display text-[3.6rem] font-extrabold leading-none tracking-[-0.04em] tabular-nums">
          {total ? avg.toFixed(1).replace('.', ',') : '–'}
        </div>
        <Stars value={avg} />
        <p className="mt-1 text-[.9rem] text-ink-2">
          {total} {total === 1 ? 'avaliação' : 'avaliações'}
        </p>
      </div>

      <div className="grid gap-1.5">
        {[5, 4, 3, 2, 1].map((k) => (
          <div
            key={k}
            className="grid grid-cols-[22px_minmax(0,1fr)_24px] items-center gap-2.5 font-mono text-xs font-medium text-ink-2"
          >
            <span>{k}★</span>
            <div className="h-1.5 overflow-hidden rounded-md bg-lilac">
              <span
                className="block h-full rounded-md bg-violet"
                style={{ width: `${total ? (counts[k] / total) * 100 : 0}%` }}
              />
            </div>
            <span>{counts[k]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
