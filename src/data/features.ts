export interface Feature {
  title: string;
  text: string;
  icon: string[];
}

export const FEATURES: Feature[] = [
  {
    title: 'Abertura por formulário',
    text: 'Um formulário simples recebe o pedido com os campos que você definir e já cria o chamado na fila certa.',
    icon: ['M5 4h14v16H5z', 'M8 9h8', 'M8 13h8', 'M8 17h5'],
  },
  {
    title: 'Filas e prioridades',
    text: 'Separe por equipe, assunto ou urgência. O que é crítico aparece primeiro, sem ninguém precisar avisar.',
    icon: ['M4 6h16', 'M4 12h12', 'M4 18h8'],
  },
  {
    title: 'Prazos de SLA',
    text: 'Cada prioridade tem um prazo de resposta e de solução. Os chamados perto de vencer ficam destacados.',
    icon: ['M12 4a8 8 0 1 0 0 16 8 8 0 1 0 0-16z', 'M12 7v5l3 2'],
  },
  {
    title: 'Histórico completo',
    text: 'Toda mudança de estado, resposta e responsável fica registrada na linha do tempo do chamado.',
    icon: ['M4 12a8 8 0 1 0 3-6.2', 'M4 4v4h4', 'M12 8v4l3 2'],
  },
  {
    title: 'Equipes e responsáveis',
    text: 'Distribua chamados entre atendentes e acompanhe a carga de cada pessoa em uma tela só.',
    icon: [
      'M6 9a3 3 0 1 0 6 0 3 3 0 1 0-6 0z',
      'M14.8 10a2.2 2.2 0 1 0 4.4 0 2.2 2.2 0 1 0-4.4 0z',
      'M3.5 19c.5-3 3-5 5.5-5s5 2 5.5 5',
      'M15 14.5c2.5 0 4.5 1.6 5 4.5',
    ],
  },
  {
    title: 'Avaliação do atendimento',
    text: 'Quem abriu o chamado dá uma nota ao final. Você enxerga onde o atendimento vai bem e onde precisa melhorar.',
    icon: ['M12 4l2.4 5 5.4.7-4 3.8 1 5.4L12 16.2 7.2 18.9l1-5.4-4-3.8 5.4-.7z'],
  },
];
