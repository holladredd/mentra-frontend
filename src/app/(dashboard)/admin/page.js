'use client';

import { FiUsers, FiActivity, FiShield, FiAlertCircle } from 'react-icons/fi';

export default function AdminDashboard() {
  const stats = [
    { label: 'Total Users', value: '1,429', icon: FiUsers, color: 'text-indigo-500', bg: 'bg-indigo-100 dark:bg-indigo-500/10' },
    { label: 'Platform Activity', value: '89%', icon: FiActivity, color: 'text-green-500', bg: 'bg-green-100 dark:bg-green-500/10' },
    { label: 'Security Alerts', value: '0', icon: FiShield, color: 'text-teal-500', bg: 'bg-teal-100 dark:bg-teal-500/10' },
    { label: 'Pending Approvals', value: '12', icon: FiAlertCircle, color: 'text-orange-500', bg: 'bg-orange-100 dark:bg-orange-500/10' },
  ];

  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Platform Administration
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-2">
          Monitor system health and manage users.
        </p>
      </div>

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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <div className="glass p-6 rounded-2xl min-h-[300px]">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">System Health</h2>
          <div className="h-[200px] flex items-center justify-center text-gray-400 dark:text-gray-500 border-2 border-dashed border-gray-200 dark:border-[#2B3544] rounded-xl">
            Metrics Graph
          </div>
        </div>
        <div className="glass p-6 rounded-2xl min-h-[300px]">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Recent Coach Applications</h2>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-gray-50 dark:bg-[#0B0F19] border border-gray-100 dark:border-[#2B3544]">
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 dark:text-white">Applicant #{i}</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Submitted 2 hours ago</p>
                </div>
                <div className="flex space-x-2">
                  <button className="px-3 py-1.5 bg-green-500/10 text-green-600 dark:text-green-400 text-xs font-semibold rounded-lg hover:bg-green-500/20 transition-colors">
                    Approve
                  </button>
                  <button className="px-3 py-1.5 bg-gray-200 dark:bg-[#2B3544] text-gray-700 dark:text-gray-300 text-xs font-semibold rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors">
                    Review
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
