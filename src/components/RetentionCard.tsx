import React from 'react';
import { RetentionData } from '../types';

interface RetentionCardProps {
  title: string;
  data: RetentionData;
  day: number;
}

const RetentionCard: React.FC<RetentionCardProps> = ({ title, data, day: _day }) => {
  const percentageColor = data.percentage >= 50 
    ? 'text-green-600' 
    : data.percentage >= 30 
    ? 'text-yellow-600' 
    : 'text-red-600';

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('ru-RU').format(num);
  };

  return (
    <div className="card p-4 md:p-6 card-hover">
      <h3 className="text-gray-900 text-lg md:text-xl font-bold mb-4 md:mb-6">{title}</h3>
      
      <div className="space-y-3 md:space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-gray-600 text-sm md:text-base">Зарегистрировано</span>
          <span className="text-xl md:text-2xl font-bold text-gray-900">{formatNumber(data.registered)}</span>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-gray-600 text-sm md:text-base">Вернулось</span>
          <span className="text-xl md:text-2xl font-bold text-gray-900">{formatNumber(data.returned)}</span>
        </div>
        
        <div className="mt-4 md:mt-6 pt-4 md:pt-6 border-t border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600 text-sm md:text-base">Retention Rate</span>
            <span className={`text-2xl md:text-3xl font-bold ${percentageColor}`}>
              {data.percentage.toFixed(1)}%
            </span>
          </div>
          
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-1000 ${
                data.percentage >= 50
                  ? 'bg-green-500'
                  : data.percentage >= 30
                  ? 'bg-yellow-500'
                  : 'bg-red-500'
              }`}
              style={{ width: `${Math.min(data.percentage, 100)}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default RetentionCard;
