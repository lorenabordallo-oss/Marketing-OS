import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Target, 
  TrendingUp, 
  ChevronRight, 
  BarChart3, 
  ArrowUpRight, 
  ArrowDownRight, 
  Instagram, 
  Youtube, 
  Users, 
  Users2,
  GraduationCap,
  Activity,
  Plus,
  Edit2,
  RefreshCw,
  X
} from 'lucide-react';

// ... (Mock data remains same structure but moved inside components or as state)

export default function Metrics() {
  const [isAddingOKR, setIsAddingOKR] = useState(false);
  const [okrs, setOkrs] = useState([
    {
      id: 'o1',
      title: 'Aumentar Autoridade da Marca',
      period: 'Q2 2026',
      progress: 65,
      keyResults: [
        { id: 'kr1', title: 'Alcançar 50k seguidores no Instagram', current: 42500, target: 50000, type: 'number', progress: 85, sourceType: 'auto' },
        { id: 'kr2', title: 'Taxa de engajamento média de 4.5%', current: 3.8, target: 4.5, type: 'percent', progress: 55, sourceType: 'manual' },
      ]
    },
    {
      id: 'o2',
      title: 'Eficiência em Performance Ads',
      period: 'Q2 2026',
      progress: 40,
      keyResults: [
        { id: 'kr3', title: 'Reduzir CAC em 15%', current: 8, target: 15, type: 'percent', progress: 40, sourceType: 'auto' },
        { id: 'kr4', title: 'ROAS médio de 4.0', current: 3.2, target: 4.0, type: 'number', progress: 40, sourceType: 'auto' },
      ]
    }
  ]);

  const [channelMetrics, setChannelMetrics] = useState([
    {
      name: 'Instagram',
      icon: Instagram,
      color: 'bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF]',
      metrics: [
        { label: 'Seguidores', value: '42.5k', change: '+2.1k', type: 'auto' },
        { label: 'Engajamento', value: '4.8%', change: '+0.2%', type: 'auto' },
        { label: 'Alcance Médio', value: '18k', change: '+15%', type: 'auto' },
      ]
    },
    {
      name: 'YouTube',
      icon: Youtube,
      color: 'bg-[#FF0000]',
      metrics: [
        { label: 'Inscritos', value: '12.8k', change: '+850', type: 'auto' },
        { label: 'Visualizações', value: '85k', change: '+12k', type: 'auto' },
        { label: 'Tempo Assistido', value: '4.2k', suffix: 'h', change: '+18%', type: 'auto' },
      ]
    },
    {
      name: 'Comunidade',
      icon: Users2,
      color: 'bg-indigo-600',
      metrics: [
        { label: 'Membros Ativos', value: '3.4k', change: '+240', type: 'manual' },
        { label: 'Posts Semanais', value: '156', change: '+12', type: 'manual' },
        { label: 'Taxa Retenção', value: '78%', change: '+3%', type: 'manual' },
      ]
    },
    {
      name: 'Universidade INK',
      icon: GraduationCap,
      color: 'bg-amber-600',
      metrics: [
        { label: 'Alunos Ativos', value: '1.2k', change: '+180', type: 'auto' },
        { label: 'Aulas Vistas', value: '45k', change: '+5.4k', type: 'auto' },
        { label: 'Cursos Concluídos', value: '850', change: '+92', type: 'auto' },
      ]
    }
  ]);

  const MONITORING_KPIs = [
    { label: 'Conversão E-commerce', value: '3.2%', change: '+0.4%', positive: true, icon: Activity, type: 'manual' },
    { label: 'ROAS Geral', value: '4.8x', change: '+1.2x', positive: true, icon: TrendingUp, type: 'manual' },
    { label: 'Volume de Leads', value: '12.450', change: '-5%', positive: false, icon: Users, type: 'auto' },
    { label: 'Custo por Lead', value: 'R$ 8,50', change: '-R$ 1,20', positive: true, icon: ArrowDownRight, type: 'auto' },
  ];

  const [isSyncing, setIsSyncing] = useState<string | null>(null);

  const handleSync = (channelName: string) => {
    setIsSyncing(channelName);
    setTimeout(() => {
      setIsSyncing(null);
      // Simulate data update
      if (channelName === 'Instagram') {
        setChannelMetrics(prev => prev.map(c => 
          c.name === 'Instagram' 
            ? { ...c, metrics: c.metrics.map(m => m.label === 'Seguidores' ? { ...m, value: '43.2k', change: '+700' } : m) }
            : c
        ));
      }
    }, 2000);
  };

  return (
    <div className="space-y-12 pb-12">
      {/* Header Info */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-2">
        <div className="space-y-1">
          <p className="text-[10px] font-black text-brand-accent uppercase tracking-[0.2em]">Planejamento Estratégico</p>
          <h2 className="text-3xl font-bold tracking-tight">Métricas e OKRs</h2>
        </div>
        <div className="flex bg-white border border-brand-border p-1 rounded-lg">
          <button className="px-4 py-1.5 rounded-md text-xs font-bold bg-brand-accent-light text-brand-accent shadow-sm">Q2 2026</button>
          <button className="px-4 py-1.5 rounded-md text-xs font-bold text-brand-text-muted hover:text-brand-text-main">Q1 2026</button>
        </div>
      </div>

      {/* OKRs Section */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-black uppercase tracking-[0.15em] text-brand-text-muted flex items-center gap-2">
            OBJETIVOS E RESULTADOS CHAVE (OKRS)
          </h3>
          <button 
            onClick={() => setIsAddingOKR(true)}
            className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-brand-accent hover:bg-brand-accent-light px-3 py-2 rounded-lg transition-colors border border-brand-accent/20"
          >
            <Plus size={14} />
            Novo Objetivo
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {okrs.map((okr) => (
            <div key={okr.id} className="bg-white rounded-xl border border-brand-border shadow-md overflow-hidden hover:border-brand-accent/30 transition-all">
              <div className="p-8 border-b border-brand-border">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-brand-accent flex items-center justify-center text-white shadow-lg shadow-brand-accent/20">
                      <Target size={24} />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-brand-text-main leading-tight">{okr.title}</h4>
                      <p className="text-[10px] font-bold text-brand-text-muted uppercase tracking-widest mt-1">{okr.period}</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-black text-brand-accent">{okr.progress}%</span>
                      <div className="w-32 h-2 bg-gray-100 rounded-full overflow-hidden shadow-inner">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${okr.progress}%` }}
                          className="h-full bg-brand-accent rounded-full"
                        />
                      </div>
                    </div>
                    <p className="text-[9px] font-bold text-brand-text-muted uppercase tracking-wider">PROGRESSO ACUMULADO</p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50/50 p-6 md:p-8 space-y-4">
                {okr.keyResults.map((kr) => (
                  <div key={kr.id} className="bg-white p-5 rounded-xl border border-brand-border shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4 group hover:shadow-md transition-all">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-brand-text-main mb-1 group-hover:text-brand-accent transition-colors">{kr.title}</p>
                      <div className="flex items-center gap-3 text-[10px] font-bold text-brand-text-muted uppercase tracking-wider">
                        <span className={`text-[8px] font-black uppercase tracking-widest px-1.5 py-0.5 rounded border mr-1 ${kr.sourceType === 'auto' ? 'text-brand-accent border-brand-accent/20 bg-brand-accent-light' : 'text-amber-600 border-amber-200 bg-amber-50'}`}>
                          {kr.sourceType}
                        </span>
                        <span>Atual: {kr.type === 'percent' ? `${kr.current}%` : kr.current}</span>
                        <ChevronRight size={10} />
                        <span className="text-brand-text-main">Meta: {kr.type === 'percent' ? `${kr.target}%` : kr.target}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="flex items-center gap-4 min-w-[120px]">
                        <div className="flex-1">
                          <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden w-24">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${kr.progress}%` }}
                              className="h-full bg-brand-accent/60 rounded-full"
                            />
                          </div>
                        </div>
                        <span className="text-xs font-bold text-brand-text-main w-8 text-right">{kr.progress}%</span>
                      </div>
                      <button className="p-2 text-brand-text-muted hover:text-brand-accent hover:bg-brand-accent-light rounded-lg transition-all opacity-0 group-hover:opacity-100">
                        <Edit2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}
                <button className="w-full py-3 border-2 border-dashed border-brand-border rounded-xl text-[10px] font-black uppercase tracking-widest text-brand-text-muted hover:border-brand-accent/50 hover:text-brand-accent transition-all">
                  + Adicionar Key Result
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Monitoring Metrics */}
      <div className="space-y-6">
        <h3 className="text-sm font-black uppercase tracking-[0.15em] text-brand-text-muted">
          MÉTRICAS DE ACOMPANHAMENTO (QUARTER)
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {MONITORING_KPIs.map((kpi, i) => (
            <div key={i} className="bg-white p-6 rounded-xl border border-brand-border shadow-sm hover:shadow-md transition-all group">
              <div className="flex items-center justify-between mb-4">
                <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center border border-brand-border group-hover:bg-brand-accent-light transition-colors">
                  <kpi.icon size={16} className="text-brand-text-muted group-hover:text-brand-accent" />
                </div>
                <div className="flex items-center gap-2">
                   <div className={`text-[8px] font-black uppercase tracking-widest px-1.5 py-0.5 rounded border ${kpi.type === 'auto' ? 'text-brand-accent border-brand-accent/20 bg-brand-accent-light' : 'text-amber-600 border-amber-200 bg-amber-50'}`}>
                    {kpi.type}
                  </div>
                   <button className="p-1 text-brand-text-muted opacity-0 group-hover:opacity-100 hover:text-brand-accent transition-all">
                    <RefreshCw size={12} />
                  </button>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${kpi.positive ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                    {kpi.change}
                  </span>
                </div>
              </div>
              <p className="text-[10px] font-bold text-brand-text-muted uppercase tracking-wider mb-1">{kpi.label}</p>
              <p className="text-2xl font-black text-brand-text-main">{kpi.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Channel Cards */}
      <div className="space-y-6">
        <h3 className="text-sm font-black uppercase tracking-[0.15em] text-brand-text-muted">
          CANAIS PROPRIOS (MÉTRICAS PRINCIPAIS)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {channelMetrics.map((channel, i) => (
            <div key={i} className="bg-white rounded-2xl border border-brand-border shadow-lg overflow-hidden group hover:border-brand-accent/20 transition-all">
              <div className={`${channel.color} p-6 text-white relative`}>
                <div className="flex items-center justify-between relative z-10">
                  <div className="flex items-center gap-3">
                    <channel.icon size={28} />
                    <h4 className="text-xl font-black uppercase tracking-wider">{channel.name}</h4>
                  </div>
                  <button 
                    onClick={() => handleSync(channel.name)}
                    disabled={isSyncing === channel.name}
                    className="bg-white/20 hover:bg-white/30 disabled:opacity-50 p-2 rounded-lg backdrop-blur-sm transition-all flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest"
                  >
                    <RefreshCw size={14} className={`${isSyncing === channel.name ? 'animate-spin' : 'group-hover:rotate-180 transition-transform duration-700'}`} />
                    {isSyncing === channel.name ? 'Sincronizando...' : 'Sincronizar'}
                  </button>
                </div>
                <div className="absolute top-0 right-0 p-4 opacity-20 transform translate-x-4 -translate-y-4 group-hover:scale-150 group-hover:rotate-12 transition-transform duration-700">
                  <channel.icon size={120} />
                </div>
              </div>
              <div className="p-8 grid grid-cols-3 gap-4">
                {channel.metrics.map((m: any, idx) => (
                  <div key={idx} className="text-center px-1 relative group/m">
                    <div className="flex flex-col items-center gap-1 mb-2">
                       <span className={`text-[7px] font-black uppercase tracking-tighter px-1 rounded border ${m.type === 'auto' ? 'text-brand-accent border-brand-accent/20 bg-brand-accent-light' : 'text-amber-600 border-amber-200 bg-amber-50'}`}>
                        {m.type}
                      </span>
                      <p className="text-[10px] font-bold text-brand-text-muted uppercase tracking-wider">{m.label}</p>
                    </div>
                    <p className="text-xl font-black text-brand-text-main">
                      {m.value}
                    </p>
                    <p className="text-[9px] font-black text-emerald-500 mt-1">{m.change}</p>
                    <button className="absolute -top-1 -right-1 p-1 bg-white border border-brand-border rounded-md shadow-sm opacity-0 group-hover/m:opacity-100 hover:text-brand-accent transition-all">
                      <Edit2 size={10} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Simplified Modal Mockup */}
      <AnimatePresence>
        {isAddingOKR && (
          <div className="fixed inset-0 bg-brand-text-main/20 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden border border-brand-border"
            >
              <div className="p-6 border-b border-brand-border flex items-center justify-between bg-gray-50">
                <h4 className="font-bold text-brand-text-main">Novo Objetivo Estratégico</h4>
                <button onClick={() => setIsAddingOKR(false)} className="text-brand-text-muted hover:text-brand-text-main p-1"><X size={20} /></button>
              </div>
              <div className="p-8 space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-brand-text-muted tracking-widest">Título do Objetivo</label>
                  <input type="text" placeholder="Ex: Dominar o Mercado de Influencers" className="w-full px-4 py-3 rounded-xl border border-brand-border focus:ring-2 focus:ring-brand-accent/20 focus:border-brand-accent outline-none font-medium" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-brand-text-muted tracking-widest">Quarter (Prazo)</label>
                    <select className="w-full px-4 py-3 rounded-xl border border-brand-border outline-none font-medium">
                      <option>Q3 2026</option>
                      <option>Q4 2026</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-brand-text-muted tracking-widest">Peso / Prioridade</label>
                    <select className="w-full px-4 py-3 rounded-xl border border-brand-border outline-none font-medium">
                      <option>Alta</option>
                      <option>Média</option>
                      <option>Baixa</option>
                    </select>
                  </div>
                </div>
                <div className="pt-4 flex gap-4">
                  <button onClick={() => setIsAddingOKR(false)} className="flex-1 py-3 px-6 rounded-xl font-bold bg-brand-accent text-white shadow-lg shadow-brand-accent/20 hover:scale-[1.02] active:scale-[0.98] transition-all">
                    Criar Objetivo
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
