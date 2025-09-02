export interface Agent {
  id: string;
  name: string;
  role: string;
  avatar: string;
  efficiency: number;
  status: 'online' | 'offline' | 'busy';
  currentTask: string;
  completedTasks: number;
  skills: string[];
  lastActive: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'completed' | 'paused';
  progress: number;
  assignedAgents: string[];
  createdAt: string;
  estimatedCompletion: string;
}

export interface PipelineStage {
  id: string;
  name: string;
  status: 'completed' | 'in-progress' | 'pending' | 'failed';
  progress: number;
  assignedAgent: string;
  estimatedTime: string;
  description: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  status: 'pending' | 'in-progress' | 'completed' | 'failed';
  assignedAgent: string;
  projectId: string;
  createdAt: string;
  dueDate: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: string;
  avatar?: string;
  createdAt: string;
}

export interface SystemMetrics {
  activeProjects: number;
  onlineAgents: number;
  tasksCompleted: number;
  systemEfficiency: number;
  weeklyGrowth: {
    projects: number;
    tasks: number;
    efficiency: number;
  };
}