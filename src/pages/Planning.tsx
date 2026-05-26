import { useState, useMemo } from 'react';
import { 
  Calendar as CalendarIcon, 
  ChevronLeft, 
  ChevronRight, 
  CheckCircle2, 
  Clock, 
  Zap, 
  Sun,
  Layers,
  MoreVertical,
  Plus
} from 'lucide-react';
import { motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { MOCK_USERS } from '../data/mockData';

type RitualType = 'daily' | 'weekly' | 'calendar';

export default function Planning() {
  const { tasks, addTask, updateTask, projects, currentUser } = useApp();
  const [activeRitual, setActiveRitual] = useState<RitualType>('daily');
  const [isAddingExtra, setIsAddingExtra] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  
  const [selectedWeeklyDate, setSelectedWeeklyDate] = useState<string>('2026-04-17');
  const [isAddingWeekly, setIsAddingWeekly] = useState(false);
  const [newWeeklyTaskTitle, setNewWeeklyTaskTitle] = useState('');

  const TODAY = new Date('2026-04-17');

  const rituals = [
    { id: 'daily', label: 'Daily Ritual', icon: Sun, description: 'Programar o dia e foco imediato' },
    { id: 'weekly', label: 'Weekly Sync', icon: Layers, description: 'Planejamento e alinhamento da semana' },
    { id: 'calendar', label: 'Roadmap', icon: CalendarIcon, description: 'Marcos estratégicos e visão trimestral' },
  ];

  const weeklyTasks = useMemo(() => {
    return tasks.filter(task => {
      if (!task.dueDate) return false;
      return task.dueDate === selectedWeeklyDate;
    });
  }, [tasks, selectedWeeklyDate]);

  const allDailyTasks = useMemo(() => {
    return tasks.filter(task => {
      if (!task.dueDate || !task.assignedTo?.includes(currentUser.id)) return false;
      const taskDate = new Date(task.dueDate);
      return taskDate.toDateString() === TODAY.toDateString();
    });
  }, [tasks, currentUser.id]);

  const handleToggleTaskStatus = (taskId: string, currentStatus: string) => {
    updateTask(taskId, { status: currentStatus === 'done' ? 'todo' : 'done' });
  };

  const handlePostponeTask = (taskId: string, currentDueDate: string) => {
    const nextDay = new Date(currentDueDate + 'T00:00:00');
    nextDay.setDate(nextDay.getDate() + 1);
    const nextDayStr = nextDay.toISOString().split('T')[0];
    updateTask(taskId, { dueDate: nextDayStr });
  };

  const handleAddDailyTask = () => {
    if (!newTaskTitle.trim()) return;
    addTask({
      title: newTaskTitle,
      status: 'todo',
      priority: 'medium',
      dueDate: TODAY.toISOString().split('T')[0],
      assignedTo: [currentUser.id],
      tags: ['Daily'],
    });
    setNewTaskTitle('');
    setIsAddingExtra(false);
  };

  const handleAddWeeklyTask = () => {
    if (!newWeeklyTaskTitle.trim()) return;
    addTask({
      title: newWeeklyTaskTitle,
      status: 'todo',
      priority: 'medium',
      dueDate: selectedWeeklyDate,
      assignedTo: [currentUser.id],
      tags: ['Weekly'],
    });
    setNewWeeklyTaskTitle('');
    setIsAddingWeekly(false);
  };

  return (
    <div className="space-y-8">
      {/* Ritual Selector */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {rituals.map((r) => {
          const Icon = r.icon;
          const isActive = activeRitual === r.id;
          
          return (
            <button
              key={r.id}
              onClick={() => setActiveRitual(r.id as RitualType)}
              className={`p-5 rounded-xl border text-left transition-all ${
                isActive 
                  ? 'bg-white border-brand-accent shadow-md ring-1 ring-brand-accent/20' 
                  : 'bg-white border-brand-border hover:border-brand-accent/30 shadow-sm'
              }`}
            >
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-4 ${
                isActive ? 'bg-brand-accent text-white' : 'bg-gray-50 text-brand-text-muted'
              }`}>
                <Icon size={20} />
              </div>
              <h3 className="text-sm font-bold tracking-tight mb-1">{r.label}</h3>
              <p className="text-[11px] text-brand-text-muted font-medium">{r.description}</p>
            </button>
          );
        })}
      </div>

      {/* Ritual Content Area */}
      <div className="min-h-[400px]">
        {activeRitual === 'daily' && (
          <motion.div 
            initial={{ opacity: 0, x: -10 }} 
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <h2 className="text-xl font-bold tracking-tight flex items-center gap-2">
                  <Zap size={20} className="text-brand-accent" />
                  Ritual Diário: Foco no Dia
                </h2>
                <p className="text-sm text-brand-text-muted font-medium">Sexta-feira, 17 de Abril de 2026</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-brand-accent-light px-3 py-1.5 rounded-lg border border-brand-accent/10">
                  <span className="text-[10px] font-black text-brand-accent uppercase tracking-widest">
                    {allDailyTasks.length} TAREFAS HOJE
                  </span>
                </div>
              </div>
            </div>

            <div className="max-w-3xl mx-auto space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-text-muted">Prioridades do Dia</h3>
                <span className="text-[9px] text-brand-text-muted italic font-medium">Mapeadas via planejamento semanal</span>
              </div>
              <div className="space-y-3">
                {allDailyTasks.map(task => (
                  <div key={task.id} className="bg-white p-4 rounded-xl border border-brand-border shadow-sm flex items-center gap-4 group hover:border-brand-accent/20 transition-all">
                    <button 
                      onClick={() => handleToggleTaskStatus(task.id, task.status)}
                      className={`w-6 h-6 rounded-md border-2 transition-all flex items-center justify-center shrink-0 ${
                        task.status === 'done' ? 'bg-emerald-500 border-emerald-500 text-white shadow-lg shadow-emerald-100' : 'border-brand-border hover:border-brand-accent'
                      }`}
                    >
                      {task.status === 'done' && <CheckCircle2 size={14} />}
                    </button>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-bold ${task.status === 'done' ? 'text-brand-text-muted/40 line-through' : 'text-brand-text-main'}`}>
                        {task.title}
                      </p>
                      <p className="text-[10px] font-bold text-brand-accent uppercase tracking-wider mt-0.5">
                        {task.projectId ? projects.find(p => p.id === task.projectId)?.title : 'Tarefa Avulsa'}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => handlePostponeTask(task.id, task.dueDate!)}
                        title="Adiar para amanhã"
                        className="p-1.5 text-brand-text-muted/40 hover:text-amber-600 hover:bg-amber-50 rounded-md transition-all opacity-0 group-hover:opacity-100"
                      >
                        <Clock size={16} />
                      </button>
                      <div className="flex -space-x-1.5">
                        {task.assignedTo?.map(uid => (
                          <img key={uid} src={MOCK_USERS.find(u => u.id === uid)?.avatarUrl} className="w-6 h-6 rounded-full border-2 border-white shadow-sm" alt="" />
                        ))}
                      </div>
                    </div>
                  </div>
                ))}

                {isAddingExtra ? (
                  <div className="bg-gray-50 p-4 rounded-xl border border-brand-accent/20 shadow-sm animate-in fade-in slide-in-from-top-2">
                    <input 
                      autoFocus
                      value={newTaskTitle}
                      onChange={(e) => setNewTaskTitle(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleAddDailyTask()}
                      placeholder="Nome da tarefa extra..." 
                      className="w-full bg-transparent border-none outline-none text-sm font-bold placeholder:text-brand-text-muted/40 mb-3"
                    />
                    <div className="flex items-center justify-end gap-2">
                      <button onClick={() => setIsAddingExtra(false)} className="px-3 py-1.5 text-[10px] font-black uppercase text-brand-text-muted hover:text-brand-text-main">Cancelar</button>
                      <button onClick={handleAddDailyTask} className="px-3 py-1.5 bg-brand-accent text-white rounded-lg text-[10px] font-black uppercase tracking-widest shadow-md">Adicionar</button>
                    </div>
                  </div>
                ) : (
                  <button 
                    onClick={() => setIsAddingExtra(true)}
                    className="w-full py-4 border-2 border-dashed border-brand-border rounded-xl text-brand-text-muted hover:border-brand-accent hover:text-brand-accent transition-all flex items-center justify-center gap-2 text-sm font-bold"
                  >
                    <Plus size={16} />
                    Adicionar tarefa surgida hoje
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}

        {activeRitual === 'weekly' && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }} 
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-8"
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2">
                <h2 className="text-2xl font-bold tracking-tight">Weekly Sync: Semana 16</h2>
                <p className="text-brand-text-muted font-medium">13 de Abr - 19 de Abr • Período de Execução Q2</p>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 border border-brand-border rounded-lg hover:bg-gray-50"><ChevronLeft size={18} /></button>
                <span className="text-sm font-bold px-4">Esta Semana</span>
                <button className="p-2 border border-brand-border rounded-lg hover:bg-gray-50"><ChevronRight size={18} /></button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-7 gap-3">
              {[
                { day: 'Seg', date: '13', fullDate: '2026-04-13' },
                { day: 'Ter', date: '14', fullDate: '2026-04-14' },
                { day: 'Qua', date: '15', fullDate: '2026-04-15' },
                { day: 'Qui', date: '16', fullDate: '2026-04-16' },
                { day: 'Sex', date: '17', fullDate: '2026-04-17' },
                { day: 'Sáb', date: '18', fullDate: '2026-04-18' },
                { day: 'Dom', date: '19', fullDate: '2026-04-19' }
              ].map((d) => (
                <button 
                  key={d.fullDate} 
                  onClick={() => setSelectedWeeklyDate(d.fullDate)}
                  className={`p-4 rounded-xl border text-center transition-all ${
                    selectedWeeklyDate === d.fullDate 
                      ? 'bg-brand-accent text-white border-brand-accent shadow-md ring-2 ring-brand-accent/10 scale-105 z-10' 
                      : 'bg-white border-brand-border hover:border-brand-accent/30 shadow-sm'
                  }`}
                >
                  <p className={`text-[10px] font-bold uppercase tracking-widest mb-1 ${selectedWeeklyDate === d.fullDate ? 'text-white/80' : 'text-brand-text-muted'}`}>{d.day}</p>
                  <p className={`text-2xl font-black ${selectedWeeklyDate === d.fullDate ? 'text-white' : 'text-brand-text-main'}`}>{d.date}</p>
                </button>
              ))}
            </div>

            <div className="bg-white rounded-xl border border-brand-border shadow-sm p-8">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-brand-text-muted">
                  Tarefas para {new Date(selectedWeeklyDate + 'T00:00:00').toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}
                </h3>
                {!isAddingWeekly && (
                  <button 
                    onClick={() => setIsAddingWeekly(true)}
                    className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-brand-accent hover:bg-brand-accent-light px-3 py-2 rounded-lg transition-colors border border-brand-accent/20"
                  >
                    <Plus size={14} />
                    Planejar Nova Tarefa
                  </button>
                )}
              </div>
              
              <div className="space-y-6">
                {isAddingWeekly && (
                  <div className="bg-gray-50 p-6 rounded-xl border border-brand-accent/20 shadow-inner mb-6 animate-in fade-in zoom-in-95">
                    <input 
                      autoFocus
                      value={newWeeklyTaskTitle}
                      onChange={(e) => setNewWeeklyTaskTitle(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleAddWeeklyTask()}
                      placeholder="Qual o objetivo para este dia?" 
                      className="w-full bg-transparent border-none outline-none text-base font-bold placeholder:text-brand-text-muted/30 mb-4"
                    />
                    <div className="flex items-center justify-end gap-3">
                      <button 
                        onClick={() => setIsAddingWeekly(false)} 
                        className="px-4 py-2 text-xs font-black uppercase text-brand-text-muted hover:text-brand-text-main"
                      >
                        Cancelar
                      </button>
                      <button 
                        onClick={handleAddWeeklyTask} 
                        className="px-6 py-2 bg-brand-accent text-white rounded-lg text-xs font-black uppercase tracking-widest shadow-md hover:bg-brand-accent-dark transition-all"
                      >
                        Salvar Tarefa
                      </button>
                    </div>
                  </div>
                )}

                {weeklyTasks.map(task => (
                  <div key={task.id} className="flex items-center gap-4 group">
                    <button 
                      onClick={() => handleToggleTaskStatus(task.id, task.status)}
                      className={`w-12 h-12 rounded-lg flex flex-col items-center justify-center shrink-0 border border-brand-border shadow-inner transition-all ${
                        task.status === 'done' ? 'bg-emerald-50 text-emerald-600 border-emerald-200' : 'bg-gray-50 text-brand-text-muted'
                      }`}
                    >
                      <span className="text-[9px] font-bold leading-none">{new Date(task.dueDate! + 'T00:00:00').toLocaleDateString('pt-BR', { weekday: 'short' }).split('-')[0]}</span>
                      {task.status === 'done' ? <CheckCircle2 size={18} className="mt-1" /> : <span className="text-lg font-black leading-tight">{new Date(task.dueDate! + 'T00:00:00').getDate()}</span>}
                    </button>
                    <div className="flex-1 min-w-0">
                      <h4 className={`text-sm font-bold truncate leading-tight mb-1 ${task.status === 'done' ? 'text-brand-text-muted/40 line-through' : 'text-brand-text-main'}`}>{task.title}</h4>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold text-indigo-500 uppercase">
                          {task.projectId ? projects.find(p => p.id === task.projectId)?.title : 'Avulsa'}
                        </span>
                        <span className="text-xs text-brand-text-muted/40">•</span>
                        <div className="flex items-center gap-1.5 text-[10px] text-brand-text-muted font-bold uppercase">
                          <CheckCircle2 size={12} className={task.status === 'done' ? 'text-emerald-500' : 'text-gray-300'} />
                          {task.status === 'done' ? 'Entregue' : 'Agendada'}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => handlePostponeTask(task.id, task.dueDate!)}
                        title="Adiar para amanhã"
                        className="p-1.5 text-brand-text-muted/40 hover:text-amber-600 hover:bg-amber-50 rounded-md transition-all opacity-0 group-hover:opacity-100"
                      >
                        <Clock size={16} />
                      </button>
                      <button className="p-2 text-brand-text-muted/40 hover:text-brand-text-main opacity-0 group-hover:opacity-100 transition-opacity">
                        <MoreVertical size={18} />
                      </button>
                    </div>
                  </div>
                ))}

                {weeklyTasks.length === 0 && !isAddingWeekly && (
                  <div className="py-12 text-center border-2 border-dashed border-brand-border rounded-xl">
                    <p className="text-sm font-bold text-brand-text-muted uppercase tracking-widest opacity-40">Nenhuma tarefa planejada</p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}

        {activeRitual === 'calendar' && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }} 
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-10 rounded-xl border border-brand-border shadow-sm text-center"
          >
            <div className="max-w-md mx-auto py-10">
              <div className="w-16 h-16 bg-brand-accent-light text-brand-accent rounded-full flex items-center justify-center mx-auto mb-6">
                <CalendarIcon size={32} />
              </div>
              <h3 className="text-xl font-bold tracking-tight mb-3">Roadmap Estratégico</h3>
              <p className="text-brand-text-muted text-sm leading-relaxed mb-8">
                Visualização de longo prazo para alinhar os grandes lançamentos e marcos do trimestre. Aqui conectamos a visão do negócio com a capacidade do time.
              </p>
              <div className="grid grid-cols-7 gap-1 opacity-20 pointer-events-none">
                {Array.from({ length: 35 }).map((_, i) => (
                  <div key={i} className="aspect-square bg-gray-100 rounded-lg"></div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

