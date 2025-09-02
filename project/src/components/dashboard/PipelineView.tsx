import React from 'react';
import { Card, CardHeader, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';
import { Play, CheckCircle, Clock, AlertCircle, User, Zap } from 'lucide-react';
import { clsx } from 'clsx';

const pipelineStages = [
  {
    id: 1,
    name: 'Code Generation',
    status: 'completed',
    progress: 100,
    agent: 'Alex',
    time: '2.3s',
  },
  {
    id: 2,
    name: 'Code Review',
    status: 'in-progress',
    progress: 75,
    agent: 'Sarah',
    time: '1.8s',
  },
  {
    id: 3,
    name: 'Unit Testing',
    status: 'pending',
    progress: 0,
    agent: 'Mike',
    time: '-',
  },
  {
    id: 4,
    name: 'Security Scan',
    status: 'pending',
    progress: 0,
    agent: 'Mike',
    time: '-',
  },
  {
    id: 5,
    name: 'Build & Deploy',
    status: 'pending',
    progress: 0,
    agent: 'Emma',
    time: '-',
  },
  {
    id: 6,
    name: 'Health Check',
    status: 'pending',
    progress: 0,
    agent: 'David',
    time: '-',
  },
];

export function PipelineView() {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'in-progress':
        return <Play className="w-5 h-5 text-blue-600" />;
      case 'pending':
        return <Clock className="w-5 h-5 text-gray-400" />;
      default:
        return <AlertCircle className="w-5 h-5 text-red-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-50 border-green-200';
      case 'in-progress':
        return 'bg-blue-50 border-blue-200';
      case 'pending':
        return 'bg-gray-50 border-gray-200';
      default:
        return 'bg-red-50 border-red-200';
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Current Pipeline: E-Commerce Platform</h3>
            <p className="text-sm text-gray-600">Progress: 65%</p>
          </div>
          <Button className="flex items-center space-x-2">
            <Play className="w-4 h-4" />
            <span>Start Pipeline</span>
          </Button>
        </div>
      </CardHeader>
      
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {pipelineStages.map((stage, index) => (
            <div
              key={stage.id}
              className={clsx(
                'p-4 rounded-lg border-2 transition-all duration-200 hover:scale-105 cursor-pointer',
                getStatusColor(stage.status)
              )}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-2xl font-bold text-gray-700">{stage.id}</span>
                {getStatusIcon(stage.status)}
              </div>
              
              <h4 className="font-semibold text-gray-900 mb-2">{stage.name}</h4>
              
              <div className="flex items-center space-x-2 mb-3">
                <User className="w-4 h-4 text-gray-500" />
                <span className="text-sm text-gray-600">Agent: {stage.agent}</span>
              </div>
              
              <div className="mb-2">
                <div className="flex justify-between text-sm text-gray-600 mb-1">
                  <span>Progress</span>
                  <span>{stage.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={clsx(
                      'h-2 rounded-full transition-all duration-500',
                      {
                        'bg-green-500': stage.status === 'completed',
                        'bg-blue-500': stage.status === 'in-progress',
                        'bg-gray-300': stage.status === 'pending',
                      }
                    )}
                    style={{ width: `${stage.progress}%` }}
                  ></div>
                </div>
              </div>
              
              <p className="text-xs text-gray-500">Time: {stage.time}</p>
            </div>
          ))}
        </div>
        
        <div className="mt-6 flex items-center justify-between text-sm text-gray-600">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span>System Status: Healthy</span>
            </div>
            <span>Active Tasks: 1</span>
            <span>Queue: 1 pending</span>
          </div>
          <div className="flex items-center space-x-2">
            <span>Model: Owen2.5-Coder-7B</span>
            <div className="flex items-center space-x-1 text-green-600">
              <Zap className="w-4 h-4" />
              <span>All agents online</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}