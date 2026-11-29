import { Reveal } from '@/components/ui/Reveal';
import type { Plan } from '@/types';
import { ContactForm } from './ContactForm';

const AFTER = [
  'Recebemos a sua mensagem.',
  'Uma pessoa da equipe lê e responde por e-mail.',
  'Combinamos o plano e a entrada em uso.',
];

export function Contact({ plans, demo }: { plans: Plan[]; demo: boolean }) {
  return (
    <section id="contato" className="scroll-mt-18 bg-violet-deep py-[clamp(64px,9vw,112px)] text-white">
      <div className="wrap grid items-start gap-8 min-[900px]:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] min-[900px]:gap-14">
        <Reveal>
          <p className="font-mono text-[12.5px] uppercase tracking-[0.12em] text-on-violet">Contato</p>
          <h2 className="mt-3 text-[clamp(2rem,4vw,3.2rem)] font-extrabold">
            Vamos conversar sobre o seu atendimento
          </h2>
          <p className="mt-5.5 max-w-[44ch] text-[1.15rem] text-on-violet">
            Conte o tamanho da equipe e o que hoje atrapalha. Respondemos pelo e-mail que você informar.
          </p>
          <ol className="mt-9 grid gap-4">
            {AFTER.map((text, i) => (
              <li key={text} className="flex items-baseline gap-3.5">
                <span className="font-mono text-xs text-on-violet">0{i + 1}</span>
                {text}
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal className="rounded-[18px] border border-line bg-white p-5.5 text-ink shadow-card sm:p-7">
          <h3 className="mb-1.5 text-[1.4rem]">Solicitar contato</h3>
          <p className="mb-5 text-[.95rem] text-ink-2">Os campos com asterisco são obrigatórios.</p>
          <ContactForm plans={plans.map((p) => ({ id: p.id, name: p.name }))} demo={demo} />
        </Reveal>
      </div>
    </section>
  );
}
