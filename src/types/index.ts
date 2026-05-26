/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type UserRole = 'coordinator' | 'collaborator';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl?: string;
}

export interface Area {
  id: string;
  name: string; // Ex: Social Media, Performance, Design
  color: string;
}

export type ProjectStatus = 'planning' | 'active' | 'on_hold' | 'completed' | 'cancelled';

export interface Project {
  id: string;
  title: string;
  description: string;
  areaId?: string;
  coordinatorId?: string;
  startDate?: string;
  endDate?: string;
  status: ProjectStatus;
  progress: number; // 0-100
  color?: string;
}

export type TaskStatus = 'todo' | 'doing' | 'done' | 'in_progress' | 'review';
export type TaskPriority = 'low' | 'medium' | 'high' | 'urgent';

export interface Task {
  id: string;
  projectId?: string;
  title: string;
  description?: string;
  assignedTo: string[]; // User IDs
  dueDate?: string;
  status: TaskStatus;
  priority: TaskPriority;
  order?: number;
  tags?: string[];
}

export interface Subtask {
  id: string;
  taskId: string;
  title: string;
  isCompleted: boolean;
}

export interface Update {
  id: string;
  entityId: string; // Project or Task ID
  userId: string;
  content: string;
  createdAt: string;
}
