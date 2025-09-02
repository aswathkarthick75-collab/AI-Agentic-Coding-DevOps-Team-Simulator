import React from 'react';
import { Card, CardContent } from '../ui/Card';
import { clsx } from 'clsx';

interface MetricsCardProps {
  title: string;
  value: string | number;
  change: string;
  changeType: 'positive' | 'negative' | 'neutral';
  icon: React.ReactNode;
  iconColor: string;
}

export function MetricsCard({ 
  title, 
  value, 
  change, 
  changeType, 
  icon, 
  iconColor 
}: MetricsCardProps) {
  return (
    <Card hover className="group">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
            <p className="text-3xl font-bold text-gray-900 mb-2">{value}</p>
            <p className={clsx(
              'text-sm font-medium',
              {
                'text-green-600': changeType === 'positive',
                'text-red-600': changeType === 'negative',
                'text-gray-600': changeType === 'neutral',
              }
            )}>
              {change}
            </p>
          </div>
          <div className={clsx(
            'w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-200 group-hover:scale-110',
            iconColor
          )}>
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}