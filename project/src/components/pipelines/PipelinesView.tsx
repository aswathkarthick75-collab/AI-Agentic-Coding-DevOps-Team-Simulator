import React from 'react';
import { Card, CardHeader, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';
import { Plus, GitBranch, Play, Pause, RotateCcw } from 'lucide-react';

export function PipelinesView() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Pipelines</h2>
          <p className="text-gray-600">CI/CD pipeline management and monitoring</p>
        </div>
        <Button className="flex items-center space-x-2">
          <Plus className="w-4 h-4" />
          <span>New Pipeline</span>
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-6">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <GitBranch className="w-5 h-5 text-blue-600" />
                <div>
                  <h3 className="font-semibold text-gray-900">E-Commerce Platform Pipeline</h3>
                  <p className="text-sm text-gray-600">main branch • Last run 5 minutes ago</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm">
                  <Pause className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="sm">
                  <RotateCcw className="w-4 h-4" />
                </Button>
                <Button size="sm">
                  <Play className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
                {[
                  { name: 'Build', status: 'success', time: '2m 15s' },
                  { name: 'Test', status: 'success', time: '1m 32s' },
                  { name: 'Security', status: 'running', time: '45s' },
                  { name: 'Deploy Staging', status: 'pending', time: '-' },
                  { name: 'E2E Tests', status: 'pending', time: '-' },
                  { name: 'Deploy Prod', status: 'pending', time: '-' },
                ].map((stage, index) => (
                  <div
                    key={index}
                    className="bg-gray-50 rounded-lg p-3 text-center hover:bg-gray-100 transition-colors duration-200"
                  >
                    <div className={`w-8 h-8 mx-auto mb-2 rounded-full flex items-center justify-center ${
                      stage.status === 'success' ? 'bg-green-100 text-green-600' :
                      stage.status === 'running' ? 'bg-blue-100 text-blue-600' :
                      'bg-gray-200 text-gray-400'
                    }`}>
                      {index + 1}
                    </div>
                    <p className="text-xs font-medium text-gray-900 mb-1">{stage.name}</p>
                    <p className="text-xs text-gray-600">{stage.time}</p>
                  </div>
                ))}
              </div>
              
              <div className="bg-blue-50 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-blue-900">Pipeline Status</p>
                    <p className="text-sm text-blue-700">Running security scan...</p>
                  </div>
                  <div className="text-2xl font-bold text-blue-600">65%</div>
                </div>
                <div className="mt-3 w-full bg-blue-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full transition-all duration-500" style={{ width: '65%' }}></div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}