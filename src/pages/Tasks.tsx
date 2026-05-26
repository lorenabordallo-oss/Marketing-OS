import { useState, useMemo } from 'react';
import { 
  Search, 
  List as ListIcon, 
  Columns as KanbanIcon, 
  CheckCircle2, 
  Clock, 
  MoreVertical,
  Plus
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MOCK_USERS } from '../data/mockData';

const statusStyles: Record<string, { label: string; color: string; border: string; bg: string }> = {
  todo: { label: 'A fazer', color: 'text-gray-600', border: 'border-gray-200', bg: 'bg-gray-100' },
  doing: { label: 'Em curso', color: 'text-blue-600', border: 'border-blue-200', bg: 'bg-blue-50' },
  in_progress: { label: 'Em curso', color: 'text-blue-600', border: 'border-blue-200', bg: 'bg-blue-50' },
  review: { label: 'Revisão', color: 'text-purple-600', border: 'border-purple-200', bg: 'bg-purple-50' },
  done: { label: 'Pronto', color: 'text-emerald-600', border: 'border-emerald-200', bg: 'bg-emerald-50' },
};

const priorityStyles: Record<string, { label: string; color: string }> = {
  low: { label: 'Baixa', color: 'text-gray-400' },
  medium: { label: 'Média', color: 'text-amber-500' },
  high: { label: 'Alta', color: 'text-rose-500' },
};

export default function Tasks() {
  const { tasks, projects, addTask, updateTask, currentUser } = useApp();
  const [view, setView] = useState<'list' | 'kanban'>('list');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string | 'all'>('all');

  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'all' || task.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [tasks, searchTerm, statusFilter]);

  const [isAdding, setIsAdding] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');

  const handleAddStandaloneTask = () => {
    if (!newTaskTitle.trim()) return;
    addTask({
      title: newTaskTitle,
      status: 'todo',
      priority: 'medium',
      dueDate: new Date().toISOString().split('T')[0],
      assignedTo: [currentUser.id],
      tags: ['Standalone'],
    });
    setNewTaskTitle('');
    setIsAdding(false);
  };

  return (
    <div className="space-y-6">
      {/* Inline Add Task Form */}
      {isAdding && (
        <div className="bg-white p-6 rounded-xl border-2 border-brand-accent shadow-xl animate-in fade-in zoom-in-95">
          <h3 className="text-sm font-black uppercase tracking-widest text-brand-text-main mb-4">Nova Tarefa Avulsa</h3>
          <div className="flex gap-4">
            <input 
              autoFocus
              className="flex-1 bg-gray-50 border border-brand-border rounded-lg px-4 py-2 text-sm font-medium focus:ring-2 focus:ring-brand-accent/20 outline-none"
              placeholder="Digite o título da tarefa..."
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAddStandaloneTask()}
            />
            <div className="flex gap-2">
              <button 
                onClick={() => setIsAdding(false)}
                className="px-4 py-2 text-xs font-black uppercase tracking-widest text-brand-text-muted hover:bg-gray-100 rounded-lg transition-colors"
              >
                Cancelar
              </button>
              <button 
                onClick={handleAddStandaloneTask}
                className="px-6 py-2 bg-brand-accent text-white rounded-lg text-xs font-black uppercase tracking-widest shadow-lg hover:bg-brand-accent-dark transition-all"
              >
                Criar Tarefa
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-text-muted" size={16} />
            <input
              type="text"
              placeholder="Buscar tarefas..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-4 py-2 bg-white border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent/20 w-[240px]"
            />
          </div>
          
          <div className="flex bg-white border border-brand-border p-1 rounded-lg">
            <button 
              onClick={() => setView('list')}
              className={`p-1.5 rounded-md transition-all ${view === 'list' ? 'bg-brand-accent-light text-brand-accent shadow-sm' : 'text-brand-text-muted hover:text-brand-text-main'}`}
            >
              <ListIcon size={18} />
            </button>
            <button 
              onClick={() => setView('kanban')}
              className={`p-1.5 rounded-md transition-all ${view === 'kanban' ? 'bg-brand-accent-light text-brand-accent shadow-sm' : 'text-brand-text-muted hover:text-brand-text-main'}`}
            >
              <KanbanIcon size={18} />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={() => setIsAdding(true)}
            className="px-4 py-2 bg-brand-accent text-white rounded-lg text-xs font-black uppercase tracking-widest flex items-center gap-2 shadow-md hover:bg-brand-accent-dark transition-all"
          >
            <Plus size={16} />
            Nova Tarefa
          </button>
          <div className="flex items-center gap-2 ml-2">
            {(['all', 'todo', 'doing', 'done'] as const).map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                  statusFilter === status 
                    ? 'bg-brand-text-main text-white' 
                    : 'bg-white text-brand-text-muted border border-brand-border hover:bg-gray-50'
                }`}
              >
                {status === 'all' ? 'Tudo' : statusStyles[status].label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {view === 'list' ? (
        <div className="space-y-2">
          {filteredTasks.map((task) => {
            const project = projects.find(p => p.id === task.projectId);
            const status = statusStyles[task.status];
            const priority = priorityStyles[task.priority];

            return (
              <div 
                key={task.id}
                className="bg-white p-4 rounded-xl border border-brand-border shadow-sm flex items-center gap-5 group hover:border-brand-accent/30 transition-all"
              >
                <button 
                  onClick={() => updateTask(task.id, { status: task.status === 'done' ? 'todo' : 'done' })}
                  className={`w-5 h-5 rounded-md border-2 transition-all flex items-center justify-center shrink-0 ${
                    task.status === 'done' ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-brand-border hover:border-brand-accent'
                  }`}
                >
                  {task.status === 'done' && <CheckCircle2 size={12} />}
                </button>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <h4 className={`text-sm font-bold tracking-tight truncate ${task.status === 'done' ? 'text-brand-text-muted/50 line-through' : 'text-brand-text-main'}`}>
                      {task.title}
                    </h4>
                    {project && (
                      <span className="text-[10px] font-bold text-indigo-500 bg-indigo-50 px-1.5 py-0.5 rounded uppercase tracking-wider shrink-0">
                        {project.title}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-wider text-brand-text-muted">
                    <span className={priority.color}>{priority.label}</span>
                    <span className="w-1 h-1 bg-brand-border rounded-full"></span>
                    <div className="flex items-center gap-1.5">
                      <Clock size={12} />
                      <span>{task.dueDate ? new Date(task.dueDate).toLocaleDateString('pt-BR') : 'Sem data'}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex -space-x-1.5 shrink-0">
                    {task.assignedTo.map((userId) => {
                      const user = MOCK_USERS.find(u => u.id === userId);
                      return (
                        <div key={userId} className="w-7 h-7 rounded-full border-2 border-white bg-gray-100 overflow-hidden" title={user?.name}>
                          <img src={user?.avatarUrl} alt={user?.name} className="w-full h-full object-cover" />
                        </div>
                      );
                    })}
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-widest ${status.color} border border-current opacity-70 w-20 text-center shrink-0`}>
                    {status.label}
                  </span>
                  <button className="p-1.5 text-brand-text-muted/40 hover:text-brand-text-main opacity-0 group-hover:opacity-100 transition-opacity">
                    <MoreVertical size={16} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide min-h-[500px]">
          {(['todo', 'doing', 'done'] as const).map((statusKey) => {
            const columnTasks = filteredTasks.filter(t => t.status === statusKey);
            const style = statusStyles[statusKey];

            return (
              <div key={statusKey} className="flex-1 min-w-[280px] space-y-4">
                <div className="flex items-center justify-between px-1">
                  <h3 className="text-[11px] font-black uppercase tracking-[0.15em] text-brand-text-muted flex items-center gap-2">
                    {style.label}
                    <span className="text-[10px] font-bold bg-brand-border text-brand-text-main px-1.5 py-0.5 rounded-full">
                      {columnTasks.length}
                    </span>
                  </h3>
                </div>

                <div className="space-y-3">
                  {columnTasks.map((task) => {
                    const project = projects.find(p => p.id === task.projectId);
                    const priority = priorityStyles[task.priority];

                    return (
                      <div 
                        key={task.id}
                        className="bg-white p-4 rounded-xl border border-brand-border shadow-sm hover:border-brand-accent/30 transition-all cursor-grab active:cursor-grabbing"
                      >
                        <div className="flex items-start justify-between mb-3">
                          {project && (
                            <span className="text-[9px] font-bold text-indigo-500 bg-indigo-50 px-2 py-0.5 rounded uppercase tracking-wider">
                              {project.title}
                            </span>
                          )}
                          <span className={`text-[10px] font-bold uppercase ${priority.color}`}>
                            {priority.label}
                          </span>
                        </div>
                        
                        <h4 className="text-sm font-bold tracking-tight mb-4 line-clamp-2">
                          {task.title}
                        </h4>

                        <div className="flex items-center justify-between">
                          <div className="flex -space-x-1.5">
                            {task.assignedTo.map((userId) => {
                              const user = MOCK_USERS.find(u => u.id === userId);
                              return (
                                <div key={userId} className="w-6 h-6 rounded-full border-2 border-white bg-gray-100 overflow-hidden shadow-sm">
                                  <img src={user?.avatarUrl} alt={user?.name} className="w-full h-full object-cover" />
                                </div>
                              );
                            })}
                          </div>
                          <div className="flex items-center gap-1.5 text-[10px] font-bold text-brand-text-muted/60 uppercase">
                            <Clock size={12} />
                            <span>{task.dueDate ? new Date(task.dueDate).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }) : 'S/D'}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

