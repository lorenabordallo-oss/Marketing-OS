/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { User, Area, Project, Task } from '../types';

export const MOCK_USERS: User[] = [
  { 
    id: 'u1', 
    name: 'Lorena Bordallo', 
    email: 'lorena@example.com', 
    role: 'coordinator',
    avatarUrl: 'https://picsum.photos/seed/lorena/100/100'
  },
  { 
    id: 'u2', 
    name: 'João Silva', 
    email: 'joao@example.com', 
    role: 'collaborator',
    avatarUrl: 'https://picsum.photos/seed/joao/100/100'
  },
  { 
    id: 'u3', 
    name: 'Maria Santos', 
    email: 'maria@example.com', 
    role: 'collaborator',
    avatarUrl: 'https://picsum.photos/seed/maria/100/100'
  },
  { 
    id: 'u4', 
    name: 'Pedro Costa', 
    email: 'pedro@example.com', 
    role: 'collaborator',
    avatarUrl: 'https://picsum.photos/seed/pedro/100/100'
  },
];

export const MOCK_AREAS: Area[] = [
  { id: 'social', name: 'Social Media', color: '#E11D48' },
  { id: 'perf', name: 'Performance', color: '#2563EB' },
  { id: 'design', name: 'Design', color: '#7C3AED' },
  { id: 'content', name: 'Conteúdo', color: '#059669' },
];

export const MOCK_PROJECTS: Project[] = [
  {
    id: 'p1',
    title: 'Nova Campanha de Outono',
    description: 'Lançamento da coleção de outono com foco em redes sociais e tráfego pago.',
    areaId: 'social',
    coordinatorId: 'u1',
    startDate: '2026-04-01',
    endDate: '2026-05-15',
    status: 'active',
    progress: 45,
  },
  {
    id: 'p2',
    title: 'Rebranding Institucional',
    description: 'Atualização da identidade visual e comunicação da marca.',
    areaId: 'design',
    coordinatorId: 'u1',
    startDate: '2026-03-15',
    endDate: '2026-06-30',
    status: 'planning',
    progress: 10,
  },
  {
    id: 'p3',
    title: 'SEO & Blog Content',
    description: 'Estratégia de conteúdo mensal para o blog oficial.',
    areaId: 'content',
    coordinatorId: 'u1',
    startDate: '2026-01-01',
    endDate: '2026-12-31',
    status: 'active',
    progress: 25,
  },
  {
    id: 'p4',
    title: 'Google Ads Q2',
    description: 'Otimização das campanhas de pesquisa para o segundo trimestre.',
    areaId: 'perf',
    coordinatorId: 'u1',
    startDate: '2026-04-01',
    endDate: '2026-06-30',
    status: 'planning',
    progress: 0,
  },
];

export const MOCK_TASKS: Task[] = [
  {
    id: 't1',
    projectId: 'p1',
    title: 'Definir Cronograma de Fotos',
    description: 'Agendar fotógrafo e modelos para o ensaio da coleção.',
    assignedTo: ['u2', 'u3'],
    dueDate: '2026-04-10',
    status: 'done',
    priority: 'high',
    order: 1,
  },
  {
    id: 't2',
    projectId: 'p1',
    title: 'Criação de Criativos para Meta Ads',
    description: 'Desenvolver as artes e vídeos para o Facebook e Instagram.',
    assignedTo: ['u3'],
    dueDate: '2026-04-17',
    status: 'doing',
    priority: 'high',
    order: 2,
  },
  {
    id: 't3',
    projectId: 'p1',
    title: 'Setup da Campanha no Gerenciador',
    description: 'Configurar públicos e orçamentos.',
    assignedTo: ['u4'],
    dueDate: '2026-04-18',
    status: 'todo',
    priority: 'medium',
    order: 3,
  },
  {
    id: 't4',
    projectId: 'p2',
    title: 'Benchmarking de Logos',
    description: 'Pesquisa de referências visuais para o novo posicionamento.',
    assignedTo: ['u1', 'u3'],
    dueDate: '2026-04-17',
    status: 'doing',
    priority: 'medium',
    order: 1,
  },
  {
    id: 't5',
    projectId: 'p3',
    title: 'Redação de Artigos (Semana 1)',
    description: 'Escrever 3 posts para o blog sobre tendências de marketing.',
    assignedTo: ['u2'],
    dueDate: '2026-04-14',
    status: 'done',
    priority: 'high',
    order: 1,
  },
  {
    id: 't6',
    projectId: 'p3',
    title: 'Otimização de SEO (Blog)',
    description: 'Ajustar meta-descriptions e tags alt das imagens.',
    assignedTo: ['u2'],
    dueDate: '2026-04-20',
    status: 'todo',
    priority: 'low',
    order: 2,
  },
  {
    id: 't7',
    projectId: 'p1',
    title: 'Aprovação de Mockups de Landing Page',
    description: 'Revisão final com a coordenadora.',
    assignedTo: ['u1', 'u2'],
    dueDate: '2026-04-17',
    status: 'todo',
    priority: 'high',
    order: 4,
  },
  {
    id: 't8',
    projectId: 'p4',
    title: 'Setup de Remarketing Dynamic',
    description: 'Configurar tags de acompanhamento no site.',
    assignedTo: ['u4'],
    dueDate: '2026-04-19',
    status: 'todo',
    priority: 'medium',
    order: 1,
  },
];

