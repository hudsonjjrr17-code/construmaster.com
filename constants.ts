import { ServiceCategory, WorkerProfile } from './types';
import { Hammer, Paintbrush, Zap, Droplets, Ruler, Truck, ShieldCheck, HardHat, Compass, PencilRuler } from 'lucide-react';

export const CATEGORIES_DATA = [
  { id: ServiceCategory.ENGENHARIA, icon: PencilRuler, description: "Projetos estruturais, laudos e acompanhamento técnico." },
  { id: ServiceCategory.ARQUITETURA, icon: Compass, description: "Projetos arquitetônicos, design de interiores e paisagismo." },
  { id: ServiceCategory.FUNDACAO, icon: Truck, description: "Alicerce, baldrames e concretagem." },
  { id: ServiceCategory.ALVENARIA, icon: HardHat, description: "Levantamento de paredes, muros e reboco." },
  { id: ServiceCategory.PINTURA, icon: Paintbrush, description: "Pintura interna, externa e texturas." },
  { id: ServiceCategory.ELETRICA, icon: Zap, description: "Instalações elétricas residenciais e prediais." },
  { id: ServiceCategory.HIDRAULICA, icon: Droplets, description: "Tubulações, esgoto e instalação de louças." },
  { id: ServiceCategory.GESSO, icon: Ruler, description: "Forros, sancas e divisórias em drywall." },
  { id: ServiceCategory.POS_OBRA, icon: ShieldCheck, description: "Limpeza pesada e detalhada para entrega." },
];

export const WORKERS_DATA: WorkerProfile[] = [
  {
    id: '1',
    name: 'Carlos Mendes',
    category: ServiceCategory.ALVENARIA,
    rating: 4.8,
    completedJobs: 124,
    imageUrl: 'https://picsum.photos/200/200?random=1',
    specialties: ['Reboco', 'Assentamento de Tijolos', 'Contrapiso'],
    description: 'Mestre de obras com 15 anos de experiência em obras residenciais.',
    reviews: [
      { id: 'r1', clientName: 'Ricardo Oliveira', rating: 5, comment: 'Serviço impecável, levantou o muro em tempo recorde.', date: '10/02/2024' },
      { id: 'r2', clientName: 'Fernanda Lima', rating: 4, comment: 'Muito bom profissional, apenas chegou um pouco atrasado no primeiro dia.', date: '05/01/2024' }
    ]
  },
  {
    id: '2',
    name: 'Ana Souza',
    category: ServiceCategory.PINTURA,
    rating: 4.9,
    completedJobs: 89,
    imageUrl: 'https://picsum.photos/200/200?random=2',
    specialties: ['Textura Projetada', 'Pintura Epóxi', 'Acabamento Fino'],
    description: 'Especialista em acabamentos finos e revitalização de fachadas.',
    reviews: [
      { id: 'r3', clientName: 'Mariana Costa', rating: 5, comment: 'A Ana é detalhista demais, minha sala ficou perfeita!', date: '15/03/2024' }
    ]
  },
  {
    id: '3',
    name: 'Roberto Lima',
    category: ServiceCategory.ELETRICA,
    rating: 5.0,
    completedJobs: 210,
    imageUrl: 'https://picsum.photos/200/200?random=3',
    specialties: ['Quadros de Distribuição', 'Fiação', 'Automação'],
    description: 'Eletricista credenciado, foco em segurança e normas técnicas.',
    reviews: []
  },
  {
    id: '4',
    name: 'Marcos Paulo',
    category: ServiceCategory.HIDRAULICA,
    rating: 4.7,
    completedJobs: 95,
    imageUrl: 'https://picsum.photos/200/200?random=4',
    specialties: ['Vazamentos', 'Instalação de Caixas D\'água', 'Esgoto'],
    description: 'Resolve problemas hidráulicos complexos com rapidez.',
    reviews: []
  },
  {
    id: '5',
    name: 'Julia Fernandes',
    category: ServiceCategory.POS_OBRA,
    rating: 4.9,
    completedJobs: 150,
    imageUrl: 'https://picsum.photos/200/200?random=5',
    specialties: ['Limpeza Fina', 'Remoção de Resíduos', 'Tratamento de Pisos'],
    description: 'Deixa sua obra impecável pronta para morar.',
    reviews: []
  },
  {
    id: '6',
    name: 'Pedro Santos',
    category: ServiceCategory.FUNDACAO,
    rating: 4.8,
    completedJobs: 78,
    imageUrl: 'https://picsum.photos/200/200?random=6',
    specialties: ['Radier', 'Sapatas', 'Estacas'],
    description: 'Experiência sólida em grandes estruturas e fundações.',
    reviews: []
  },
  {
    id: '7',
    name: 'Dr. Fernando Torres',
    category: ServiceCategory.ENGENHARIA,
    rating: 5.0,
    completedJobs: 45,
    imageUrl: 'https://picsum.photos/200/200?random=7',
    specialties: ['Cálculo Estrutural', 'Laudos Técnicos', 'Gestão de Obras'],
    description: 'Engenheiro Civil registrado no CREA. Garanto a segurança e a economia da sua estrutura.',
    reviews: [
      { id: 'r4', clientName: 'Construtora Alpha', rating: 5, comment: 'Excelente acompanhamento técnico.', date: '20/03/2024' }
    ]
  },
  {
    id: '8',
    name: 'Arq. Beatriz Melo',
    category: ServiceCategory.ARQUITETURA,
    rating: 5.0,
    completedJobs: 62,
    imageUrl: 'https://picsum.photos/200/200?random=8',
    specialties: ['Projeto Arquitetônico', 'Design de Interiores', 'Regularização'],
    description: 'Transformo sonhos em projetos. Arquitetura moderna, funcional e sustentável.',
    reviews: [
      { id: 'r5', clientName: 'Sofia Martins', rating: 5, comment: 'Amei o projeto da minha casa nova!', date: '12/04/2024' }
    ]
  }
];