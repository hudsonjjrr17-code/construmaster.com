export enum ServiceCategory {
  FUNDACAO = 'Fundação e Estrutura',
  ALVENARIA = 'Alvenaria e Pedreiro',
  PINTURA = 'Pintura e Acabamento',
  ELETRICA = 'Elétrica',
  HIDRAULICA = 'Hidráulica',
  GESSO = 'Gesso e Drywall',
  POS_OBRA = 'Limpeza Pós-Obra',
  REFORMAS = 'Reformas Gerais',
  ENGENHARIA = 'Engenharia Civil',
  ARQUITETURA = 'Arquitetura e Urbanismo'
}

export interface Review {
  id: string;
  clientName: string;
  rating: number; // 1 to 5
  comment: string;
  date: string;
}

export interface WorkerProfile {
  id: string;
  name: string;
  category: ServiceCategory | string;
  rating: number;
  completedJobs: number;
  imageUrl: string;
  specialties: string[];
  description: string;
  reviews: Review[];
  // Auth fields
  email?: string;
  password?: string;
}

export interface ClientLead {
  id: string;
  clientName: string;
  phone: string;
  email: string;
  serviceCategory: string;
  description: string;
  date: string;
  status: 'Novo' | 'Em Andamento' | 'Concluído';
  preferredWorkerId?: string; // Para vincular lead ao trabalhador
}

export interface QuoteRequest {
  clientName: string;
  phone: string;
  email: string;
  serviceCategory: ServiceCategory | string;
  description: string;
  preferredWorkerId?: string; 
}

export type ViewState = 'HOME' | 'WORKERS' | 'QUOTE' | 'SERVICES' | 'ADMIN';