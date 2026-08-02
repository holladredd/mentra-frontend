'use client';

import { FiSearch, FiMoreVertical } from 'react-icons/fi';

const users = [
  { name: 'Alex M.', email: 'alex@example.com', role: 'Student', joined: 'Jul 28, 2026', status: 'Active' },
  { name: 'Sarah K.', email: 'sarah@example.com', role: 'Coach', joined: 'Jun 15, 2026', status: 'Active' },
  { name: 'Jamie L.', email: 'jamie@example.com', role: 'Student', joined: 'Aug 1, 2026', status: 'Pending' },
  { name: 'Mark J.', email: 'mark@example.com', role: 'Coach', joined: 'May 10, 2026', status: 'Active' },
];

export default function AdminUsersPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">User Management</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-2">View and manage all platform users.</p>
        </div>
        <div className="relative">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
          <input type="text" placeholder="Search users..." className="pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-[#2B3544] bg-white dark:bg-[#1A2332] text-gray-900 dark:text-white text-sm outline-none focus:ring-2 focus:ring-indigo-500 transition-all" />
        </div>
      </div>

      <div className="glass rounded-2xl overflow-hidden">
        <div className="p-6">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs font-bold text-gray-400 uppercase tracking-wider">
                <th className="pb-4">User</th>
                <th className="pb-4 hidden md:table-cell">Role</th>
                <th className="pb-4 hidden md:table-cell">Joined</th>
                <th className="pb-4">Status</th>
                <th className="pb-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-[#2B3544]">
              {users.map((u, i) => (
                <tr key={i} className="hover:bg-gray-50 dark:hover:bg-[#0B0F19] transition-colors">
                  <td className="py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                        {u.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">{u.name}</p>
                        <p className="text-xs text-gray-400">{u.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 hidden md:table-cell">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${u.role === 'Coach' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' : 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400'}`}>{u.role}</span>
                  </td>
                  <td className="py-4 hidden md:table-cell text-gray-500 dark:text-gray-400">{u.joined}</td>
                  <td className="py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${u.status === 'Active' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400'}`}>{u.status}</span>
                  </td>
                  <td className="py-4 text-right">
                    <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-[#2B3544] rounded-lg transition-colors">
                      <FiMoreVertical size={16} />
                    </button>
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
