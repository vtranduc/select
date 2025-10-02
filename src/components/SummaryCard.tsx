import React from 'react';
import type { MetricData, ChartData } from '../types';

interface SummaryCardProps {
  metric: MetricData;
  chartData?: ChartData;
}

const SummaryCard: React.FC<SummaryCardProps> = ({ metric, chartData }) => {
  const formatNumber = (num: number): string => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  const SimpleBarChart: React.FC<{ data: ChartData }> = ({ data }) => {
    const maxValue = Math.max(...data.values);
    
    return (
      <div className="flex items-end space-x-1 h-16">
        {data.values.map((value, index) => (
          <div
            key={index}
            className="flex-1 bg-blue-200 rounded-t"
            style={{
              height: `${(value / maxValue) * 100}%`,
              minHeight: '4px'
            }}
            title={`${data.labels[index]}: ${value}`}
            aria-label={`Bar for ${data.labels[index]} with value ${value}`}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-gray-600">{metric.label}</h3>
        <div className={`flex items-center text-sm ${
          metric.changeType === 'increase' ? 'text-green-600' : 'text-red-600'
        }`}>
          <span className="mr-1">
            {metric.changeType === 'increase' ? '↗' : '↘'}
          </span>
          {Math.abs(metric.change)}%
        </div>
      </div>
      
      <div className="text-3xl font-bold text-gray-900 mb-4">
        {formatNumber(metric.value)}
      </div>
      
      {chartData && (
        <div className="mt-4">
          <div className="text-xs text-gray-500 mb-2">Trend (6 months)</div>
          <SimpleBarChart data={chartData} />
          <div className="flex justify-between text-xs text-gray-400 mt-1">
            {chartData.labels.map((label, index) => (
              <span key={index}>{label}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SummaryCard;
