'use client';

import { useAuth } from '../../../hooks/useAuth';
import Link from 'next/link';
import { FiUsers, FiDollarSign, FiStar, FiTrendingUp } from 'react-icons/fi';
import { coachStudents } from '../../../lib/data';

export default function CoachDashboard() {
  const { user } = useAuth();
  
  const stats = [
    { label: 'Active Students', value: '12', icon: FiUsers, color: 'text-indigo-500', bg: 'bg-indigo-100 dark:bg-indigo-500/10' },
    { label: 'Total Earnings', value: '₦2,450,000', icon: FiDollarSign, color: 'text-green-500', bg: 'bg-green-100 dark:bg-green-500/10' },
    { label: 'Avg Rating', value: '4.9', icon: FiStar, color: 'text-yellow-500', bg: 'bg-yellow-100 dark:bg-yellow-500/10' },
    { label: 'Profile Views', value: '342', icon: FiTrendingUp, color: 'text-blue-500', bg: 'bg-blue-100 dark:bg-blue-500/10' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Coach Overview
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-2">
            Manage your students and track your performance.
          </p>
        </div>
        <button className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium transition-colors shadow-sm self-start md:self-auto">
          Create Curriculum
        </button>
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

      <div className="glass p-6 rounded-2xl mt-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Enrolled Students</h2>
          <Link href="/coach/students" className="text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:underline">View All</Link>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-500 dark:text-gray-400">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-[#0B0F19] dark:text-gray-400 rounded-xl">
              <tr>
                <th scope="col" className="px-6 py-3 rounded-l-xl">Student Name</th>
                <th scope="col" className="px-6 py-3">Course</th>
                <th scope="col" className="px-6 py-3">Progress</th>
                <th scope="col" className="px-6 py-3 rounded-r-xl">Status</th>
              </tr>
            </thead>
            <tbody>
              {coachStudents.map((s, i) => (
                <tr key={i} className="bg-white dark:bg-transparent border-b dark:border-[#2B3544] hover:bg-gray-50 dark:hover:bg-[#0B0F19] transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center text-white font-bold text-sm">
                        {s.name.charAt(0)}
                      </div>
                      {s.name}
                    </div>
                  </td>
                  <td className="px-6 py-4">{s.course}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-200 dark:bg-[#2B3544] rounded-full h-1.5 w-24">
                        <div className="bg-indigo-500 h-1.5 rounded-full" style={{ width: `${s.progress}%` }} />
                      </div>
                      <span className="text-xs">{s.progress}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${s.status === 'Active' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'}`}>
                      {s.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
