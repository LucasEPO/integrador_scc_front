export function Footer() {
  return (
    <footer className="border-t border-line py-8">
      <div className="wrap flex flex-wrap justify-between gap-3 text-[.9rem] text-ink-2">
        <span>© {new Date().getFullYear()} SCC. Todos os direitos reservados.</span>
        <a href="#topo" className="transition-colors hover:text-violet">
          Voltar ao topo ↑
        </a>
      </div>
    </footer>
  );
}
