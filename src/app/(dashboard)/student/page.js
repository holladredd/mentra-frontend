'use client';

import { useAuth } from '../../../hooks/useAuth';
import { FiClock, FiBook, FiAward, FiCalendar } from 'react-icons/fi';

export default function StudentDashboard() {
  const { user } = useAuth();
  
  const stats = [
    { label: 'Upcoming Classes', value: '3', icon: FiCalendar, color: 'text-blue-500', bg: 'bg-blue-100 dark:bg-blue-500/10' },
    { label: 'Hours Learned', value: '24', icon: FiClock, color: 'text-indigo-500', bg: 'bg-indigo-100 dark:bg-indigo-500/10' },
    { label: 'Active Courses', value: '2', icon: FiBook, color: 'text-purple-500', bg: 'bg-purple-100 dark:bg-purple-500/10' },
    { label: 'Certificates', value: '1', icon: FiAward, color: 'text-pink-500', bg: 'bg-pink-100 dark:bg-pink-500/10' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Welcome back, {user?.name || 'Student'}! 👋
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-2">
            Here's what's happening with your learning journey today.
          </p>
        </div>
        <button className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium transition-colors shadow-sm self-start md:self-auto">
          Find a Coach
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="glass p-6 rounded-2xl flex items-center space-x-4 card-hover">
            <div className={`p-4 rounded-xl ${stat.bg} ${stat.color}`}>
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{stat.label}</p>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
        {/* Main Content Area */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass p-6 rounded-2xl min-h-[300px]">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Learning Progress</h2>
            <div className="h-full flex items-center justify-center text-gray-400 dark:text-gray-500 border-2 border-dashed border-gray-200 dark:border-[#2B3544] rounded-xl">
              Chart Placeholder
            </div>
          </div>
        </div>

        {/* Sidebar Widgets */}
        <div className="space-y-6">
          <div className="glass p-6 rounded-2xl">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Up Next</h2>
            <div className="space-y-4">
              {[1, 2].map((i) => (
                <div key={i} className="flex items-start space-x-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-[#0B0F19] transition-colors cursor-pointer border border-transparent hover:border-gray-100 dark:hover:border-[#2B3544]">
                  <div className="w-10 h-10 rounded-lg bg-indigo-100 dark:bg-indigo-500/20 flex-shrink-0 flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-bold">
                    {i}
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 dark:text-white">UX Design Basics</h4>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Today, 2:00 PM with Sarah K.</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
