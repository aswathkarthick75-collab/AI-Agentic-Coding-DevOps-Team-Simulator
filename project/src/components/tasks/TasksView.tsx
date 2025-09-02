import React from 'react';
import { Card, CardHeader, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';
import { Plus, AlertTriangle, Clock, CheckCircle, User } from 'lucide-react';
import { clsx } from 'clsx';

const mockTasks = [
  {
    id: '1',
    title: 'Implement user authentication',
    description: 'Set up secure authentication system with JWT tokens',
    priority: 'high',
    status: 'in-progress',
    assignedAgent: 'Alex',
    projectId: '1',
    createdAt: '2024-01-20',
    dueDate: '2024-01-22',
  },
  {
    id: '2',
    title: 'Code review for payment module',
    description: 'Review and validate payment processing implementation',
    priority: 'critical',
    status: 'pending',
    assignedAgent: 'Sarah',
    projectId: '1',
    createdAt: '2024-01-20',
    dueDate: '2024-01-21',
  },
  {
    id: '3',
    title: 'Unit tests for API endpoints',
    description: 'Create comprehensive test suite for REST API',
    priority: 'medium',
    status: 'pending',
    assignedAgent: 'Mike',
    projectId: '1',
    createdAt: '2024-01-20',
    dueDate: '2024-01-23',
  },
];

export function TasksView() {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'high':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low':
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'in-progress':
        return <Clock className="w-5 h-5 text-blue-600" />;
      case 'pending':
        return <AlertTriangle className="w-5 h-5 text-yellow-600" />;
      default:
        return <AlertTriangle className="w-5 h-5 text-red-600" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Task Queue</h2>
          <p className="text-gray-600">Manage and monitor task assignments</p>
        </div>
        <Button className="flex items-center space-x-2">
          <Plus className="w-4 h-4" />
          <span>New Task</span>
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {mockTasks.map((task) => (
          <Card key={task.id} hover className="group">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    {getStatusIcon(task.status)}
                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-200">
                      {task.title}
                    </h3>
                    <span className={clsx(
                      'px-2 py-1 rounded-md text-xs font-medium border',
                      getPriorityColor(task.priority)
                    )}>
                      {task.priority.toUpperCase()}
                    </span>
                  </div>
                  
                  <p className="text-gray-600 mb-4">{task.description}</p>
                  
                  <div className="flex items-center space-x-6">
                    <div className="flex items-center space-x-2">
                      <User className="w-4 h-4 text-gray-500" />
                      <span className="text-sm text-gray-600">Agent: {task.assignedAgent}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-gray-500" />
                      <span className="text-sm text-gray-600">Due: {task.dueDate}</span>
                    </div>
                  </div>
                </div>
                
                <div className="ml-4">
                  <Button variant="outline" size="sm">
                    View Details
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}