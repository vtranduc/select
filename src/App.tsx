import { useState } from 'react';
import DataTable from './components/DataTable';
import SummaryCard from './components/SummaryCard';
import Sidebar from './components/Sidebar';
import { mockUsers, mockMetrics, mockChartData } from './data/mockData';

function App() {
  const [activeSidebarItem, setActiveSidebarItem] = useState('dashboard');

  const renderContent = () => {
    switch (activeSidebarItem) {
      case 'dashboard':
        return (
          <div className="space-y-6">
            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockMetrics.map((metric, index) => (
                <SummaryCard
                  key={index}
                  metric={metric}
                  chartData={index === 0 ? mockChartData : undefined}
                />
              ))}
            </div>
            
            {/* Data Table */}
            <DataTable data={mockUsers} />
          </div>
        );
      case 'users':
        return <DataTable data={mockUsers} />;
      case 'analytics':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockMetrics.map((metric, index) => (
              <SummaryCard
                key={index}
                metric={metric}
                chartData={mockChartData}
              />
            ))}
          </div>
        );
      case 'settings':
        return (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Settings</h2>
            <p className="text-gray-600">Settings panel would go here.</p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        {/* Sidebar */}
        <Sidebar 
          activeItem={activeSidebarItem} 
          onItemClick={setActiveSidebarItem} 
        />
        
        {/* Main Content */}
        <div className="flex-1 p-6">
          <div className="max-w-7xl mx-auto">
            {renderContent()}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
