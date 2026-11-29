import { SectionHead } from '@/components/layout/SectionHead';
import { Reveal } from '@/components/ui/Reveal';
import { FEATURES } from '@/data/features';
import { FeatureCard } from './FeatureCard';

export function Features() {
  return (
    <section id="recursos" className="scroll-mt-18 py-[clamp(64px,9vw,112px)]">
      <div className="wrap">
        <Reveal>
          <SectionHead eyebrow="Recursos" title="Tudo o que um atendimento organizado precisa">
            Sem configuração longa. A equipe começa a abrir e responder chamados no mesmo dia.
          </SectionHead>
        </Reveal>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,18rem),1fr))] gap-4.5">
          {FEATURES.map((f, i) => (
            <FeatureCard key={f.title} feature={f} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
