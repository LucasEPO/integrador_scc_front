import type { Review } from '@/types';

export const REVIEWS_SAMPLE: Review[] = [
  { id: 1, name: 'Marina Alves', company: 'Ótica Exemplo', rating: 5, createdAt: '2026-10-14', text: 'Os chamados deixaram de se perder em mensagens soltas. Hoje sei quem está cuidando de cada um.' },
  { id: 2, name: 'Rafael Costa', company: 'Clínica Modelo', rating: 5, createdAt: '2026-10-02', text: 'A fila por prioridade mudou a nossa manhã. O que é urgente aparece primeiro, sem ninguém precisar avisar.' },
  { id: 3, name: 'Camila Duarte', company: 'Escritório Amostra', rating: 4, createdAt: '2026-09-21', text: 'Fácil de usar. A equipe aprendeu em um dia e o histórico por chamado já resolveu várias discussões.' },
  { id: 4, name: 'Bruno Teixeira', company: 'Transportes Teste', rating: 5, createdAt: '2026-09-08', text: 'Conseguimos medir o tempo de resposta pela primeira vez. Isso mudou a conversa com os clientes.' },
  { id: 5, name: 'Helena Prado', company: 'Escola Piloto', rating: 4, createdAt: '2026-08-27', text: 'A avaliação ao fim do chamado ajuda a ver onde o atendimento pode melhorar.' },
  { id: 6, name: 'Tiago Nunes', company: 'Provedor Fictício', rating: 5, createdAt: '2026-08-11', text: 'Antes eram planilhas e grupos de mensagem. Agora tudo fica num lugar só, com responsável e prazo.' },
];
