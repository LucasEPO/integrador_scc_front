import { Reveal } from '@/components/ui/Reveal';
import { Stars } from '@/components/ui/Stars';
import { formatMonthYear, initials } from '@/lib/format';
import type { Review } from '@/types';

export function ReviewCard({ review, index }: { review: Review; index: number }) {
  const meta = [review.company, formatMonthYear(review.createdAt)].filter(Boolean).join(' · ');

  return (
    <Reveal delay={(index % 2) * 70} className="h-full">
      <article className="flex h-full flex-col gap-3.5 rounded-[14px] border border-line bg-white p-5.5">
        <Stars value={review.rating} />
        <p className="flex-1 wrap-anywhere">{review.text}</p>
        <div className="flex min-w-0 items-center gap-3">
          <span className="grid size-9.5 flex-none place-items-center rounded-full bg-lilac font-display text-sm font-extrabold text-violet-deep">
            {initials(review.name)}
          </span>
          <div className="min-w-0">
            <b className="block text-[.95rem] leading-tight">{review.name}</b>
            {meta && <span className="text-[.85rem] text-ink-2">{meta}</span>}
          </div>
        </div>
      </article>
    </Reveal>
  );
}
