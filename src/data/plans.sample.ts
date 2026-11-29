import type { Plan } from '@/types';

export const PLANS_SAMPLE: Plan[] = [
  {
    id: 'essencial',
    name: 'Essencial',
    tag: 'Para começar',
    monthly: 59,
    features: [
      'Até 3 atendentes',
      'Formulário de abertura de chamados',
      'Fila única com prioridades',
      'Histórico de cada chamado',
    ],
  },
  {
    id: 'equipe',
    name: 'Equipe',
    tag: 'Mais escolhido',
    monthly: 149,
    highlight: true,
    features: [
      'Até 15 atendentes',
      'Várias filas e responsáveis',
      'Prazos de SLA por prioridade',
      'Avaliação ao encerrar o chamado',
      'Relatórios mensais',
    ],
  },
  {
    id: 'empresa',
    name: 'Empresa',
    tag: 'Sob medida',
    monthly: null,
    features: [
      'Atendentes ilimitados',
      'Integração por API',
      'Permissões por equipe',
      'Acompanhamento dedicado',
    ],
  },
];
