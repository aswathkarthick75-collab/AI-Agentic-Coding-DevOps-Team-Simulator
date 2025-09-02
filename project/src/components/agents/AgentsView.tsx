import React from 'react';
import { AgentCard } from './AgentCard';
import { Agent } from '../../types';

const mockAgents: Agent[] = [
  {
    id: '1',
    name: 'Alex',
    role: 'Senior Developer',
    avatar: '',
    efficiency: 94,
    status: 'busy',
    currentTask: 'Code Generation',
    completedTasks: 134,
    skills: ['React', 'TypeScript', 'Node.js'],
    lastActive: '2 minutes ago',
  },
  {
    id: '2',
    name: 'Sarah',
    role: 'Code Reviewer',
    avatar: '',
    efficiency: 96,
    status: 'busy',
    currentTask: 'Code Review',
    completedTasks: 101,
    skills: ['Code Quality', 'Best Practices', 'Security'],
    lastActive: '1 minute ago',
  },
  {
    id: '3',
    name: 'Mike',
    role: 'QA Engineer',
    avatar: '',
    efficiency: 92,
    status: 'online',
    currentTask: 'Unit Testing',
    completedTasks: 85,
    skills: ['Unit Testing', 'E2E Testing', 'Security Audits'],
    lastActive: 'Active now',
  },
  {
    id: '4',
    name: 'Emma',
    role: 'DevOps Engineer',
    avatar: '',
    efficiency: 89,
    status: 'online',
    currentTask: 'Build & Deploy',
    completedTasks: 73,
    skills: ['CI/CD', 'Docker', 'AWS'],
    lastActive: 'Active now',
  },
  {
    id: '5',
    name: 'David',
    role: 'System Monitor',
    avatar: '',
    efficiency: 97,
    status: 'online',
    currentTask: 'Health Check',
    completedTasks: 156,
    skills: ['Monitoring', 'Analytics', 'Performance'],
    lastActive: 'Active now',
  },
];

export function AgentsView() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">AI Agents</h2>
          <p className="text-gray-600">Manage your development team</p>
        </div>
        <div className="flex items-center space-x-2 text-green-600">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-sm font-medium">All agents online</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {mockAgents.map((agent) => (
          <AgentCard key={agent.id} agent={agent} />
        ))}
      </div>
    </div>
  );
}