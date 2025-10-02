import React from "react";
import type { MetricData, ChartData } from "../types";

interface SummaryCardProps {
  metric: MetricData;
  chartData?: ChartData;
}

const SummaryCard: React.FC<SummaryCardProps> = ({ metric, chartData }) => {
  const formatNumber = (num: number): string => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + "M";
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + "K";
    }
    return num.toString();
  };

  const getIcon = (label: string) => {
    if (label.includes("Users")) return "👥";
    if (label.includes("Transactions")) return "💳";
    if (label.includes("Revenue")) return "💰";
    return "📊";
  };

  const SimpleBarChart: React.FC<{ data: ChartData }> = ({ data }) => {
    const maxValue = Math.max(...data.values);

    return (
      <div className="flex items-end space-x-1 h-16">
        {data.values.map((value, index) => (
          <div
            key={index}
            className="flex-1 bg-gradient-to-t from-blue-400 to-blue-300 rounded-t"
            style={{
              height: `${(value / maxValue) * 100}%`,
              minHeight: "4px",
            }}
            title={`${data.labels[index]}: ${value}`}
            aria-label={`Bar for ${data.labels[index]} with value ${value}`}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-4 sm:p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center">
          <div className="w-8 h-8 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center mr-3">
            <span className="text-lg">{getIcon(metric.label)}</span>
          </div>
          <h3 className="text-sm font-medium text-gray-600">{metric.label}</h3>
        </div>
        <div
          className={`flex items-center text-sm font-medium px-2 py-1 rounded-full ${
            metric.changeType === "increase"
              ? "text-green-700 bg-green-100"
              : "text-red-700 bg-red-100"
          }`}
        >
          <span className="mr-1">
            {metric.changeType === "increase" ? "↗" : "↘"}
          </span>
          {Math.abs(metric.change)}%
        </div>
      </div>

      <div className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
        {formatNumber(metric.value)}
      </div>

      {chartData && (
        <div className="mt-4">
          <div className="text-xs text-gray-500 mb-2 font-medium">
            Trend (6 months)
          </div>
          <SimpleBarChart data={chartData} />
          <div className="flex justify-between text-xs text-gray-400 mt-2">
            {chartData.labels.map((label, index) => (
              <span key={index} className="font-medium">
                {label}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SummaryCard;
