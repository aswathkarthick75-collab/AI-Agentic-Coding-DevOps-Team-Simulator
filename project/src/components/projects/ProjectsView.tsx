import React from 'react';
import { Card, CardHeader, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';
import { Plus, Calendar, Users, TrendingUp } from 'lucide-react';

const mockProjects = [
  {
    id: '1',
    name: 'E-Commerce Platform',
    description: 'Full-stack e-commerce solution with React frontend and Node.js backend',
    status: 'active',
    progress: 65,
    assignedAgents: ['Alex', 'Sarah', 'Mike'],
    createdAt: '2024-01-15',
    estimatedCompletion: '2024-02-15',
  },
];

export function ProjectsView() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Projects</h2>
          <p className="text-gray-600">Manage your development projects</p>
        </div>
        <Button className="flex items-center space-x-2">
          <Plus className="w-4 h-4" />
          <span>New Project</span>
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {mockProjects.map((project) => (
          <Card key={project.id} hover>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{project.name}</h3>
                  <p className="text-gray-600">{project.description}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                    Active
                  </span>
                </div>
              </div>
            </CardHeader>
            
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <div className="flex items-center space-x-2 mb-2">
                    <TrendingUp className="w-4 h-4 text-blue-600" />
                    <span className="text-sm font-medium text-gray-700">Progress</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-blue-600 h-3 rounded-full transition-all duration-500"
                      style={{ width: `${project.progress}%` }}
                    ></div>
                  </div>
                  <p className="text-2xl font-bold text-gray-900 mt-2">{project.progress}%</p>
                </div>
                
                <div>
                  <div className="flex items-center space-x-2 mb-2">
                    <Users className="w-4 h-4 text-purple-600" />
                    <span className="text-sm font-medium text-gray-700">Assigned Agents</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.assignedAgents.map((agent) => (
                      <span
                        key={agent}
                        className="px-2 py-1 bg-purple-100 text-purple-800 rounded-md text-sm font-medium"
                      >
                        {agent}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div>
                  <div className="flex items-center space-x-2 mb-2">
                    <Calendar className="w-4 h-4 text-orange-600" />
                    <span className="text-sm font-medium text-gray-700">Timeline</span>
                  </div>
                  <p className="text-sm text-gray-600">Started: {project.createdAt}</p>
                  <p className="text-sm text-gray-600">Due: {project.estimatedCompletion}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}