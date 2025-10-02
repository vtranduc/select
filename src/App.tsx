import { useState } from "react";
import DataTable from "./components/DataTable";
import SummaryCard from "./components/SummaryCard";
import Sidebar from "./components/Sidebar";
import { mockUsers, mockMetrics, mockChartData } from "./data/mockData";

function App() {
  const [activeSidebarItem, setActiveSidebarItem] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const renderContent = () => {
    switch (activeSidebarItem) {
      case "dashboard":
        return (
          <div className="space-y-6">
            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6">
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
      case "users":
        return <DataTable data={mockUsers} />;
      case "analytics":
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6">
            {mockMetrics.map((metric, index) => (
              <SummaryCard
                key={index}
                metric={metric}
                chartData={mockChartData}
              />
            ))}
          </div>
        );
      case "settings":
        return (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 sm:p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Settings
            </h2>
            <p className="text-gray-600">Settings panel would go here.</p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="flex">
        {/* Mobile Overlay */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <div
          className={`${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          } lg:translate-x-0 fixed lg:static inset-y-0 left-0 z-50 w-64 transition-transform duration-300 ease-in-out`}
        >
          <Sidebar
            activeItem={activeSidebarItem}
            onItemClick={(item) => {
              setActiveSidebarItem(item);
              setSidebarOpen(false);
            }}
          />
        </div>

        {/* Main Content */}
        <div className="flex-1 min-w-0">
          {/* Mobile Header - Only show on mobile and tablet */}
          <div className="lg:hidden bg-white shadow-sm border-b border-gray-200 px-4 py-3 flex items-center justify-between">
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
              aria-label="Open menu"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
            <h1 className="text-lg font-semibold text-gray-900">
              SaaS Dashboard
            </h1>
            <div className="w-10" /> {/* Spacer for centering */}
          </div>

          <div className="p-4 sm:p-6 lg:p-8">
            <div className="max-w-7xl mx-auto">{renderContent()}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
