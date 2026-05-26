import React, { createContext, useContext, useState, ReactNode } from 'react';
import { MOCK_TASKS, MOCK_PROJECTS, MOCK_USERS } from '../data/mockData';
import { Task, Project, User } from '../types';

interface AppContextType {
  currentUser: User;
  tasks: Task[];
  projects: Project[];
  addTask: (task: Omit<Task, 'id'>) => void;
  updateTask: (taskId: string, updates: Partial<Task>) => void;
  addProject: (project: Omit<Project, 'id'>) => void;
  setCurrentUser: (user: User) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User>(MOCK_USERS[0]);
  const [tasks, setTasks] = useState<Task[]>(MOCK_TASKS as Task[]);
  const [projects, setProjects] = useState<Project[]>(MOCK_PROJECTS as Project[]);

  const addTask = (taskData: Omit<Task, 'id'>) => {
    const newTask: Task = {
      ...taskData,
      id: `task-${Date.now()}`,
    };
    setTasks(prev => [...prev, newTask]);
  };

  const updateTask = (taskId: string, updates: Partial<Task>) => {
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, ...updates } : t));
  };

  const addProject = (projectData: Omit<Project, 'id'>) => {
    const newProject: Project = {
      ...projectData,
      id: `proj-${Date.now()}`,
    };
    setProjects(prev => [...prev, newProject]);
  };

  return (
    <AppContext.Provider value={{ 
      currentUser, 
      setCurrentUser, 
      tasks, 
      projects, 
      addTask, 
      updateTask, 
      addProject 
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
}
