import { ButtonLink } from '@/components/ui/Button';
import { Chip } from '@/components/ui/Chip';
import HeroScene from './HeroScene';

export function Hero() {
  return (
    <section
      id="hero"
      data-hero
      className="relative overflow-hidden bg-paper bg-[radial-gradient(60%_90%_at_82%_40%,#e9e0fd_0%,transparent_70%)]"
    >
      <div className="absolute inset-0">
        <HeroScene />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-1 bg-[linear-gradient(180deg,#fff_0,#fff_58%,transparent_100%)] min-[900px]:bg-[linear-gradient(90deg,#fff_0,#fff_30%,transparent_64%)]"
      />

      <div className="wrap relative z-2 pb-[clamp(40px,6vw,64px)] pt-[clamp(72px,10vw,120px)]">
        <p className="font-mono text-[12.5px] uppercase tracking-[0.12em] text-violet-deep">
          SCC · Sistema de chamados
        </p>
        <h1 className="mt-4.5 max-w-[13ch] text-[clamp(2.4rem,5.6vw,4.4rem)] font-extrabold">
          Cada chamado no lugar certo, <em className="not-italic text-violet">do pedido à solução.</em>
        </h1>
        <p className="mt-5.5 max-w-[44ch] text-[1.15rem] text-ink-2">
          O SCC organiza a abertura, o atendimento e o encerramento dos chamados da sua equipe em um só
          lugar, com responsável e prazo em cada um.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="#planos">Ver planos</ButtonLink>
          <ButtonLink href="#contato" variant="ghost">
            Falar com a equipe
          </ButtonLink>
        </div>

        <div
          aria-label="Ciclo de um chamado"
          className="mt-[clamp(40px,7vw,72px)] flex flex-wrap items-center gap-2.5 font-mono text-xs text-ink-2"
        >
          <Chip tone="open">Aberto</Chip>
          <span aria-hidden="true">→</span>
          <Chip tone="doing">Em andamento</Chip>
          <span aria-hidden="true">→</span>
          <Chip tone="done">Resolvido</Chip>
        </div>
      </div>
    </section>
  );
}
