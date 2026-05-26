import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  Calendar, 
  CheckCircle2, 
  Clock, 
  MoreVertical,
  Plus,
  MessageSquare
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MOCK_AREAS, MOCK_USERS } from '../data/mockData';

const statusStyles: Record<string, { label: string; color: string }> = {
  todo: { label: 'A fazer', color: 'bg-gray-100 text-gray-700' },
  doing: { label: 'Em curso', color: 'bg-blue-100 text-blue-700' },
  in_progress: { label: 'Em curso', color: 'bg-blue-100 text-blue-700' },
  review: { label: 'Revisão', color: 'bg-purple-100 text-purple-700' },
  done: { label: 'Pronto', color: 'bg-emerald-100 text-emerald-700' },
};

const priorityStyles: Record<string, { label: string; color: string }> = {
  low: { label: 'Baixa', color: 'text-gray-400' },
  medium: { label: 'Média', color: 'text-amber-500' },
  high: { label: 'Alta', color: 'text-rose-500' },
};

export default function ProjectDetail() {
  const { id } = useParams();
  const { tasks, projects, addTask, updateTask } = useApp();
  
  const project = projects.find(p => p.id === id);
  const projectTasks = tasks.filter(t => t.projectId === id);
  const area = project ? MOCK_AREAS.find(a => a.id === (project as any).areaId) : null;

  if (!project) {
    return (
      <div className="text-center py-20">
        <p className="text-brand-text-muted">Projeto não encontrado.</p>
        <Link to="/projects" className="text-brand-accent font-semibold hover:underline mt-4 inline-block">
          Voltar para projetos
        </Link>
      </div>
    );
  }

  const handleAddTask = () => {
    const title = prompt('Título da nova tarefa:');
    const date = prompt('Data de execução (AAAA-MM-DD):', '2026-04-18');
    if (title) {
      addTask({
        title,
        projectId: id,
        status: 'todo',
        priority: 'medium',
        dueDate: date || undefined,
        assignedTo: ['u1'],
        tags: ['Projeto'],
      });
    }
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header Info */}
      <div className="space-y-4">
        <Link 
          to="/projects" 
          className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-brand-text-muted hover:text-brand-accent transition-colors"
        >
          <ArrowLeft size={14} />
          Voltar para projetos
        </Link>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <span 
                className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider"
                style={{ backgroundColor: `${area?.color}15`, color: area?.color }}
              >
                {area?.name || 'Geral'}
              </span>
              <span className="text-[10px] text-brand-text-muted font-bold uppercase tracking-widest">#{project.id}</span>
            </div>
            <h1 className="text-4xl font-bold tracking-tight">{project.title}</h1>
            <p className="text-brand-text-muted max-w-2xl leading-relaxed">{project.description}</p>
          </div>

          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-brand-border rounded-lg text-sm font-semibold text-brand-text-muted hover:bg-gray-50 transition-colors shadow-sm">
              <MessageSquare size={18} />
              <span>Discussão</span>
            </button>
            <button 
              onClick={handleAddTask}
              className="flex items-center gap-2 px-4 py-2 bg-brand-accent text-white rounded-lg text-sm font-semibold hover:bg-blue-700 transition-all shadow-sm"
            >
              <Plus size={18} />
              <span>Nova Tarefa</span>
            </button>
          </div>
        </div>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Tasks */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold uppercase tracking-widest text-brand-text-muted flex items-center gap-2">
              LISTA DE TAREFAS
              <span className="text-[10px] font-bold text-brand-accent bg-brand-accent-light px-2 py-0.5 rounded-full">
                {projectTasks.length}
              </span>
            </h3>
          </div>

          <div className="space-y-3">
            {projectTasks.map((task) => {
              const status = statusStyles[task.status];
              const priority = priorityStyles[task.priority];

              return (
                <div 
                  key={task.id}
                  className="bg-white p-5 rounded-xl border border-brand-border shadow-sm hover:border-brand-accent/30 transition-all flex items-center gap-5 group"
                >
                  <button 
                    onClick={() => updateTask(task.id, { status: task.status === 'done' ? 'todo' : 'done' })}
                    className={`w-5 h-5 rounded-md border-2 transition-all flex items-center justify-center shrink-0 ${
                      task.status === 'done' ? 'bg-emerald-500 border-emerald-500 text-white shadow-emerald-200 shadow-lg' : 'border-brand-border hover:border-brand-accent'
                    }`}
                  >
                    {task.status === 'done' && <CheckCircle2 size={12} />}
                  </button>
                  
                  <div className="flex-1 min-w-0">
                    <h4 className={`text-sm font-bold tracking-tight truncate ${task.status === 'done' ? 'text-brand-text-muted/50 line-through' : 'text-brand-text-main'}`}>
                      {task.title}
                    </h4>
                    <div className="flex items-center gap-3 mt-1 text-[10px] font-bold uppercase tracking-wider text-brand-text-muted">
                      <span className={priority.color}>{priority.label}</span>
                      <span className="w-1 h-1 bg-brand-border rounded-full"></span>
                      <div className="flex items-center gap-1.5">
                        <Clock size={12} className="text-brand-text-muted/60" />
                        <span>{task.dueDate ? new Date(task.dueDate).toLocaleDateString('pt-BR') : 'Sem data'}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex -space-x-1.5">
                      {task.assignedTo.map((userId) => {
                        const user = MOCK_USERS.find(u => u.id === userId);
                        return (
                          <div 
                            key={userId}
                            className="w-7 h-7 rounded-full border-2 border-white bg-gray-100 overflow-hidden shadow-sm"
                            title={user?.name}
                          >
                            <img src={user?.avatarUrl} alt={user?.name} className="w-full h-full object-cover" />
                          </div>
                        );
                      })}
                    </div>
                    <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-widest ${status.color} border border-current opacity-70`}>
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
        </div>

        {/* Right Column: Sidebar info */}
        <div className="space-y-6">
          <div className="bg-white p-8 rounded-xl border border-brand-border shadow-sm space-y-8">
            <div>
              <h4 className="text-[10px] font-black text-brand-text-muted uppercase tracking-[0.1em] mb-4">Progresso Geral</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-black text-brand-accent">{project.progress}%</span>
                  <span className="text-[10px] font-bold text-brand-text-muted/40 uppercase">META: 100%</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-brand-accent rounded-full shadow-inner transition-all duration-700"
                    style={{ width: `${project.progress}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-brand-border flex items-center justify-between">
              <div className="flex items-center gap-3 text-sm">
                <div className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center border border-brand-border">
                  <Calendar size={20} className="text-brand-text-muted" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-brand-text-muted/60 uppercase tracking-wider leading-none mb-1">Prazo Final</p>
                  <p className="font-bold text-brand-text-main">
                    {(project as any).endDate ? new Date((project as any).endDate).toLocaleDateString('pt-BR') : 'Indefinido'}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-brand-border">
              <h4 className="text-[10px] font-black text-brand-text-muted uppercase tracking-[0.1em] mb-5">Equipe no Projeto</h4>
              <div className="space-y-4">
                {MOCK_USERS.slice(0, 3).map((user) => (
                  <div key={user.id} className="flex items-center gap-4 group">
                    <img src={user.avatarUrl} alt={user.name} className="w-9 h-9 rounded-full border-2 border-white shadow-sm transition-transform group-hover:scale-105" />
                    <div>
                      <p className="text-sm font-bold text-brand-text-main leading-none mb-1">{user.name}</p>
                      <p className="text-[10px] font-bold text-brand-text-muted uppercase tracking-wider">{user.role === 'coordinator' ? 'Coordenadora' : 'Colaborador'}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


