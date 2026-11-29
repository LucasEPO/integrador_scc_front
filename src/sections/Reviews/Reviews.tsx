import { SectionHead } from '@/components/layout/SectionHead';
import { Reveal } from '@/components/ui/Reveal';
import type { Review } from '@/types';
import { ReviewCard } from './ReviewCard';
import { ReviewForm } from './ReviewForm';
import { ReviewSummary } from './ReviewSummary';

export function Reviews({ reviews, demo }: { reviews: Review[]; demo: boolean }) {
  return (
    <section id="avaliacoes" className="scroll-mt-18 py-[clamp(64px,9vw,112px)]">
      <div className="wrap">
        <Reveal>
          <SectionHead eyebrow="Avaliações" title="O que quem usa o SCC diz">
            Conte como foi sua experiência. Sua avaliação é enviada para a equipe e publicada depois de revisada.
          </SectionHead>
        </Reveal>

        <div className="grid items-start gap-8 min-[1000px]:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
          <div>
            <Reveal>
              <ReviewSummary reviews={reviews} />
            </Reveal>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {reviews.map((r, i) => (
                <ReviewCard key={r.id} review={r} index={i} />
              ))}
            </div>
            {demo && (
              <p className="mt-4.5 font-mono text-xs text-ink-2">
                Avaliações de exemplo com nomes fictícios. Substitua pelos dados reais vindos do back-end.
              </p>
            )}
          </div>

          <Reveal className="rounded-[18px] border border-line bg-white p-5.5 shadow-card sm:p-7">
            <h3 className="mb-1.5 text-[1.4rem]">Deixe sua avaliação</h3>
            <p className="mb-5 text-[.95rem] text-ink-2">Leva menos de um minuto.</p>
            <ReviewForm demo={demo} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
