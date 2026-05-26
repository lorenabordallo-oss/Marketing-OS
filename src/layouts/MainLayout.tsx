/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { 
  LayoutDashboard, 
  FolderKanban, 
  CheckSquare, 
  Bell, 
  Settings, 
  User as UserIcon,
  ChevronRight,
  Plus
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { MOCK_USERS } from '../data/mockData';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
  { icon: FolderKanban, label: 'Projetos', path: '/projects' },
  { icon: CheckSquare, label: 'Tarefas', path: '/tasks' },
];

interface MainLayoutProps {
  children: React.ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
  const location = useLocation();
  const { currentUser, setCurrentUser } = useApp();

  const handleSwitchUser = () => {
    // Cycle through mock users for testing personalization
    const currentIndex = MOCK_USERS.findIndex(u => u.id === currentUser.id);
    const nextIndex = (currentIndex + 1) % MOCK_USERS.length;
    setCurrentUser(MOCK_USERS[nextIndex]);
  };

  return (
    <div className="flex h-screen bg-brand-bg font-sans text-brand-text-main antialiased">
      {/* Sidebar */}
      <aside className="w-[260px] bg-brand-sidebar border-r border-brand-border flex flex-col p-6 shrink-0">
        <div className="logo-area flex items-center gap-3 mb-10">
          <div className="w-8 h-8 bg-brand-accent rounded-lg flex items-center justify-center text-white font-bold">
            M
          </div>
          <span className="font-bold text-lg tracking-tight">Marketing OS</span>
        </div>

        <nav className="flex-1 space-y-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-sm transition-all ${
                  isActive 
                    ? 'bg-brand-accent-light text-brand-accent font-medium' 
                    : 'text-brand-text-muted hover:bg-gray-50 hover:text-brand-text-main'
                }`}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="pt-5 border-t border-brand-border mt-auto">
          <div 
            onClick={handleSwitchUser}
            className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors group"
            title="Clique para trocar de usuário (Teste)"
          >
            <div className="w-8 h-8 rounded-full bg-brand-accent-light flex items-center justify-center text-brand-accent font-bold text-xs overflow-hidden">
              {currentUser.avatarUrl ? (
                <img src={currentUser.avatarUrl} alt="" className="w-full h-full object-cover" />
              ) : (
                currentUser.name.split(' ').map(n => n[0]).join('')
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold truncate leading-tight group-hover:text-brand-accent">{currentUser.name}</p>
              <p className="text-[11px] text-brand-text-muted truncate uppercase tracking-wider font-medium">{currentUser.role === 'coordinator' ? 'Coordenadora' : 'Colaborador'}</p>
            </div>
            <Settings size={16} className="text-brand-text-muted group-hover:rotate-90 transition-transform" />
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden px-12 py-10">
        {/* Header section (replaces top bar for a cleaner look) */}
        <header className="mb-8 flex items-center justify-between shrink-0">
          <div>
            <span className="inline-block px-3 py-1 bg-brand-accent-light text-brand-accent text-[11px] font-bold rounded-full mb-3 uppercase tracking-wider">
              {navItems.find(item => item.path === location.pathname)?.label || 'Detalhes'}
            </span>
            <h2 className="text-3xl font-bold tracking-tight">
              {navItems.find(item => item.path === location.pathname)?.label || 'Projeto'}
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 text-brand-text-muted hover:text-brand-text-main rounded-lg hover:bg-gray-100 transition-colors relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-brand-accent rounded-full border-2 border-white"></span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-brand-accent text-white rounded-lg text-sm font-semibold hover:bg-blue-700 transition-all shadow-sm">
              <Plus size={18} />
              <span>Novo Projeto</span>
            </button>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto min-h-0 -mx-4 px-4 scrollbar-hide">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="max-w-6xl"
          >
            {children}
          </motion.div>
        </div>
      </main>
    </div>
  );
}

