import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, Plus, MoreVertical, Calendar } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MOCK_AREAS } from '../data/mockData';

const statusMap: Record<string, { label: string; color: string }> = {
  planning: { label: 'Planejamento', color: 'bg-blue-100 text-blue-700' },
  active: { label: 'Ativo', color: 'bg-emerald-100 text-emerald-700' },
  on_hold: { label: 'Em espera', color: 'bg-amber-100 text-amber-700' },
  completed: { label: 'Concluído', color: 'bg-gray-100 text-gray-700' },
  cancelled: { label: 'Cancelado', color: 'bg-rose-100 text-rose-700' },
};

export default function Projects() {
  const { projects, addProject } = useApp();
  const [filterArea, setFilterArea] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProjects = useMemo(() => {
    return projects.filter(project => {
      const matchesArea = filterArea ? (project as any).areaId === filterArea : true;
      const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesArea && matchesSearch;
    });
  }, [projects, filterArea, searchTerm]);

  const handleAddProject = () => {
    const title = prompt('Nome do projeto:');
    if (title) {
      addProject({
        title,
        description: 'Novo projeto adicionado via sistema.',
        color: '#3B82F6',
        status: 'planning',
        progress: 0,
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 scrollbar-hide">
          <button
            onClick={() => setFilterArea(null)}
            className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors whitespace-nowrap ${
              filterArea === null ? 'bg-brand-accent text-white' : 'bg-white text-brand-text-muted border border-brand-border hover:bg-gray-50'
            }`}
          >
            Todos
          </button>
          {MOCK_AREAS.map((area) => (
            <button
              key={area.id}
              onClick={() => setFilterArea(area.id)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors whitespace-nowrap ${
                filterArea === area.id ? 'bg-brand-accent text-white' : 'bg-white text-brand-text-muted border border-brand-border hover:bg-gray-50'
              }`}
            >
              {area.name}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-text-muted" size={16} />
            <input
              type="text"
              placeholder="Buscar projetos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-4 py-2 bg-white border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent/20 w-[240px]"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => {
          const area = MOCK_AREAS.find(a => a.id === (project as any).areaId);
          const status = statusMap[project.status];

          return (
            <Link 
              key={project.id} 
              to={`/projects/${project.id}`}
              className="group bg-white rounded-xl border border-brand-border shadow-sm hover:shadow-md transition-all p-6 flex flex-col gap-4"
            >
              <div className="flex items-start justify-between">
                <span 
                  className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider"
                  style={{ backgroundColor: `${area?.color || '#3B82F6'}15`, color: area?.color || '#3B82F6' }}
                >
                  {area?.name || 'Geral'}
                </span>
                <button className="text-brand-text-muted hover:text-brand-text-main">
                  <MoreVertical size={16} />
                </button>
              </div>

              <div>
                <h4 className="font-bold text-lg group-hover:text-brand-accent transition-colors line-clamp-1 tracking-tight">
                  {project.title}
                </h4>
                <p className="text-sm text-brand-text-muted line-clamp-2 mt-1 leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div className="mt-auto space-y-4 pt-4 border-t border-gray-50">
                <div className="flex items-center justify-between text-[11px] font-medium text-brand-text-muted">
                  <div className="flex items-center gap-1.5 uppercase tracking-wide">
                    <Calendar size={13} />
                    <span>{(project as any).startDate ? new Date((project as any).startDate).toLocaleDateString('pt-BR', { month: 'short', day: 'numeric' }) : 'Indefinido'}</span>
                  </div>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${status?.color || 'bg-gray-100'}`}>
                    {status?.label || project.status}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[10px] font-bold text-brand-text-muted uppercase tracking-wider">
                    <span>Progresso</span>
                    <span>{project.progress}%</span>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-brand-accent rounded-full transition-all duration-500 shadow-sm"
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                </div>
              </div>
            </Link>
          );
        })}

        <button 
          onClick={handleAddProject}
          className="bg-white border border-dashed border-brand-border rounded-xl p-6 flex flex-col items-center justify-center gap-3 text-brand-text-muted hover:border-brand-accent hover:text-brand-accent transition-all min-h-[240px] shadow-sm"
        >
          <div className="w-10 h-10 rounded-full bg-brand-accent-light flex items-center justify-center">
            <Plus size={24} />
          </div>
          <span className="text-sm font-bold uppercase tracking-wider">Novo Projeto</span>
        </button>
      </div>

      {filteredProjects.length === 0 && (
        <div className="py-20 text-center">
          <p className="text-gray-500">Nenhum projeto encontrado para estes filtros.</p>
        </div>
      )}
    </div>
  );
}

