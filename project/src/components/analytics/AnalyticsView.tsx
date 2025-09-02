import React from 'react';
import { Card, CardHeader, CardContent } from '../ui/Card';
import { TrendingUp, Clock, Target, Zap } from 'lucide-react';

export function AnalyticsView() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Analytics</h2>
        <p className="text-gray-600">Performance insights and system metrics</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Performance Trends</h3>
                <p className="text-sm text-gray-600">Last 30 days</p>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Task Completion Rate</span>
                <span className="text-lg font-bold text-green-600">+18%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Code Quality Score</span>
                <span className="text-lg font-bold text-blue-600">94%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Deployment Frequency</span>
                <span className="text-lg font-bold text-purple-600">2.3/day</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <Target className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Agent Performance</h3>
                <p className="text-sm text-gray-600">Individual metrics</p>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {['Alex', 'Sarah', 'Mike', 'Emma', 'David'].map((agent, index) => (
                <div key={agent} className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">{agent}</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-16 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${90 + index * 2}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium text-gray-900">{90 + index * 2}%</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Response Times</h3>
                <p className="text-sm text-gray-600">Average processing</p>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900 mb-2">2.1s</div>
                <p className="text-sm text-gray-600">Average Response Time</p>
              </div>
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <div className="text-lg font-bold text-blue-600">1.2s</div>
                  <p className="text-xs text-gray-600">Code Gen</p>
                </div>
                <div>
                  <div className="text-lg font-bold text-green-600">0.8s</div>
                  <p className="text-xs text-gray-600">Review</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}