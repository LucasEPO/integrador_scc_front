/** Estrelas somente leitura (nota já dada). */
export function Stars({ value }: { value: number }) {
  const n = Math.max(0, Math.min(5, Math.round(value)));
  return (
    <span
      role="img"
      aria-label={`Nota ${n} de 5`}
      className="whitespace-nowrap text-[1.05rem] tracking-[2px] text-violet"
    >
      {'★'.repeat(n)}
      <span className="text-line">{'★'.repeat(5 - n)}</span>
    </span>
  );
}
