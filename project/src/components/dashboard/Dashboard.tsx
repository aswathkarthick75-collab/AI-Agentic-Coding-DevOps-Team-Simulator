import React from 'react';
import { MetricsCard } from './MetricsCard';
import { PipelineView } from './PipelineView';
import { FolderOpen, Bot, CheckCircle, TrendingUp } from 'lucide-react';

export function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricsCard
          title="Active Projects"
          value="1"
          change="+2 this week"
          changeType="positive"
          icon={<FolderOpen className="w-6 h-6 text-white" />}
          iconColor="bg-blue-500"
        />
        <MetricsCard
          title="Online Agents"
          value="5"
          change="All systems operational"
          changeType="positive"
          icon={<Bot className="w-6 h-6 text-white" />}
          iconColor="bg-green-500"
        />
        <MetricsCard
          title="Tasks Completed"
          value="1,247"
          change="+18% from last month"
          changeType="positive"
          icon={<CheckCircle className="w-6 h-6 text-white" />}
          iconColor="bg-purple-500"
        />
        <MetricsCard
          title="System Efficiency"
          value="94%"
          change="+2% improvement"
          changeType="positive"
          icon={<TrendingUp className="w-6 h-6 text-white" />}
          iconColor="bg-orange-500"
        />
      </div>

      <PipelineView />
    </div>
  );
}