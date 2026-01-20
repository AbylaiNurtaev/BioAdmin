import React from 'react';

interface MetricCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  gradient?: string;
  subtitle?: string;
}

const MetricCard: React.FC<MetricCardProps> = ({ 
  title, 
  value, 
  icon, 
  gradient: _gradient = 'from-blue-500 to-purple-500',
  subtitle 
}) => {
  return (
    <div className="card p-4 md:p-6 card-hover">
      <div className="flex items-start justify-between mb-3 md:mb-4">
        <div className="p-2 md:p-3 rounded-lg bg-gray-100 text-gray-700">
          {icon}
        </div>
        {subtitle && (
          <span className="text-xs text-gray-500 font-medium">{subtitle}</span>
        )}
      </div>
      <h3 className="text-gray-600 text-xs md:text-sm font-medium mb-2">{title}</h3>
      <p className="text-2xl md:text-3xl font-bold text-gray-900">{value}</p>
    </div>
  );
};

export default MetricCard;
