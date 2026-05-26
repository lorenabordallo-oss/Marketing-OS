/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useMemo } from 'react';
import { 
  Target, 
  AlertCircle, 
  Calendar as CalendarIcon, 
  CheckCircle2, 
  ArrowRight,
  Star
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MOCK_USERS } from '../data/mockData';
import { motion } from 'motion/react';

export default function Dashboard() {
  const { tasks, projects, currentUser } = useApp();
  
  // Simulação de data: 17 de Abril de 2026 (mesma do Ritual Diário)
  const TODAY_STR = '2026-04-17';
  const TODAY = new Date(TODAY_STR + 'T00:00:00');
  
  const firstName = currentUser.name.split(' ')[0];

  // 1. 3 Prioridades do Dia (Assinadas para o usuário logado e com vencimento hoje)
  const priorities = useMemo(() => {
    return tasks
      .filter(t => 
        t.assignedTo?.includes(currentUser.id) && 
        t.dueDate === TODAY_STR && 
        t.status !== 'done'
      )
      .slice(0, 3);
  }, [tasks, currentUser.id]);

  // 2. Pontos de Atenção (Tarefas atrasadas do usuário logado)
  const pointsOfAttention = useMemo(() => {
    return tasks.filter(t => {
      if (!t.dueDate || t.status === 'done' || !t.assignedTo?.includes(currentUser.id)) return false;
      const dueDate = new Date(t.dueDate + 'T00:00:00');
      return dueDate < TODAY;
    });
  }, [tasks, currentUser.id]);

  // 3. Eventos Próximos (Do Roadmap/Projetos - Visão Geral do Time)
  const upcomingEvents = useMemo(() => {
    return projects
      .filter(p => new Date(p.endDate + 'T00:00:00') >= TODAY)
      .sort((a, b) => a.endDate.localeCompare(b.endDate))
      .slice(0, 3);
  }, [projects]);

  const getActionPhrase = () => {
    const phrases = [
      "Vamos conquistar o dia!",
      "Pronta para fazer acontecer?",
      "O sucesso é construído hoje.",
      "Foco total nos objetivos!",
      "Dia de alta performance pela frente."
    ];
    return phrases[Math.floor(Math.random() * phrases.length)];
  };

  return (
    <div className="space-y-10 pb-12">
      {/* Saudação */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col gap-1"
      >
        <h1 className="text-3xl font-black text-brand-text-main tracking-tight">
          Bom dia, <span className="text-brand-accent">{firstName}</span>.
        </h1>
        <p className="text-brand-text-muted font-medium italic">
          {getActionPhrase()}
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Painel Central: Prioridades e Roadmap */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Seção 1: Prioridades do Dia */}
          <section className="bg-white rounded-2xl border border-brand-border shadow-sm overflow-hidden">
            <div className="p-6 border-b border-brand-border flex items-center justify-between bg-gray-50/50">
              <div className="flex items-center gap-2">
                <Star className="text-amber-500" size={18} fill="currentColor" />
                <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-brand-text-muted">Prioridades de Hoje</h3>
              </div>
              <span className="text-[10px] font-bold text-brand-accent px-2 py-1 bg-brand-accent/10 rounded">
                {priorities.length} TAREFAS
              </span>
            </div>
            <div className="p-6 space-y-4">
              {priorities.length > 0 ? (
                priorities.map(task => (
                  <div key={task.id} className="group flex items-center gap-4 p-4 rounded-xl border border-transparent hover:border-brand-accent/20 hover:bg-brand-accent-light/30 transition-all cursor-pointer">
                    <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                      <Target size={20} className="text-brand-text-muted" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-sm text-brand-text-main truncate group-hover:text-brand-accent transition-colors">
                        {task.title}
                      </h4>
                      <p className="text-[10px] font-bold text-brand-text-muted uppercase tracking-wider mt-0.5">
                        {projects.find(p => p.id === task.projectId)?.title}
                      </p>
                    </div>
                    <ArrowRight size={16} className="text-brand-text-muted opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                  </div>
                ))
              ) : (
                <div className="py-8 text-center">
                  <CheckCircle2 size={32} className="mx-auto text-emerald-500 mb-3 opacity-20" />
                  <p className="text-xs font-bold text-brand-text-muted uppercase tracking-widest">Nada planejado para hoje!</p>
                </div>
              )}
            </div>
          </section>

          {/* Seção 3: Eventos Próximos (Roadmap) */}
          <section className="bg-white rounded-2xl border border-brand-border shadow-sm overflow-hidden">
            <div className="p-6 border-b border-brand-border flex items-center gap-2 bg-gray-50/50">
              <CalendarIcon className="text-brand-accent" size={18} />
              <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-brand-text-muted">Eventos próximos</h3>
            </div>
            <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              {upcomingEvents.map(project => {
                const daysLeft = Math.ceil((new Date(project.endDate + 'T00:00:00').getTime() - TODAY.getTime()) / (1000 * 60 * 60 * 24));
                return (
                  <div key={project.id} className="p-5 rounded-xl border border-brand-border bg-gray-50/30 space-y-3 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:scale-125 transition-transform">
                        <Target size={40} />
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-brand-accent uppercase tracking-widest mb-1">{project.areaId}</p>
                      <h4 className="text-xs font-black text-brand-text-main leading-tight line-clamp-2">{project.title}</h4>
                    </div>
                    <div className="pt-2 border-t border-brand-border flex items-center justify-between">
                      <span className="text-[9px] font-black text-brand-text-muted uppercase">Entrega em</span>
                      <span className={`text-[10px] font-black uppercase ${daysLeft <= 7 ? 'text-rose-600' : 'text-brand-text-main'}`}>
                        {daysLeft} Dias
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Barra Lateral: Pontos de Atenção */}
        <div className="space-y-8">
          <section className="bg-white rounded-2xl border border-brand-border shadow-sm overflow-hidden sticky top-8">
            <div className="p-6 border-b border-brand-border flex items-center gap-2 bg-rose-50/30">
              <AlertCircle className="text-rose-600" size={18} />
              <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-rose-600">Pontos de Atenção</h3>
            </div>
            <div className="p-6 space-y-4">
              {pointsOfAttention.length > 0 ? (
                pointsOfAttention.map(task => (
                  <div key={task.id} className="p-4 rounded-xl border border-rose-100 bg-rose-50/20 group hover:border-rose-300 transition-all">
                    <div className="flex items-start justify-between mb-2">
                       <span className="px-2 py-0.5 rounded text-[9px] font-black uppercase bg-rose-100 text-rose-600">Atrasada</span>
                       <span className="text-[9px] font-bold text-brand-text-muted">{new Date(task.dueDate! + 'T00:00:00').toLocaleDateString('pt-BR')}</span>
                    </div>
                    <h4 className="text-sm font-bold text-brand-text-main leading-tight group-hover:text-rose-700 transition-colors">{task.title}</h4>
                    <p className="text-[10px] font-bold text-brand-text-muted uppercase tracking-wider mt-2">
                        {projects.find(p => p.id === task.projectId)?.title}
                    </p>
                  </div>
                ))
              ) : (
                <div className="py-12 text-center">
                  <p className="text-xs font-bold text-brand-text-muted uppercase tracking-widest opacity-40 italic">Tudo em dia!</p>
                </div>
              )}
              
              {pointsOfAttention.length > 0 && (
                <button className="w-full py-4 text-[10px] font-black uppercase tracking-widest text-rose-600 bg-rose-50 border border-transparent hover:border-rose-200 rounded-xl transition-all">
                  Resolver Tudo
                </button>
              )}
            </div>
          </section>
        </div>

      </div>
    </div>
  );
}


