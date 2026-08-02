'use client';

import { FiMail, FiMoreVertical } from 'react-icons/fi';

const students = [
  { name: 'Alex M.', course: 'Advanced React Patterns', progress: 72, status: 'Active' },
  { name: 'Jamie L.', course: 'UI/UX Design Fundamentals', progress: 45, status: 'Active' },
  { name: 'Casey R.', course: 'Advanced React Patterns', progress: 100, status: 'Completed' },
];

export default function CoachStudentsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">My Students</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-2">Track and manage your enrolled students.</p>
        </div>
        <button className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-medium transition-colors shadow-sm">
          Invite Student
        </button>
      </div>

      <div className="glass rounded-2xl overflow-hidden">
        <div className="p-6">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs font-bold text-gray-400 uppercase tracking-wider">
                <th className="pb-4">Student</th>
                <th className="pb-4 hidden md:table-cell">Course</th>
                <th className="pb-4 hidden md:table-cell">Progress</th>
                <th className="pb-4">Status</th>
                <th className="pb-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-[#2B3544]">
              {students.map((s, i) => (
                <tr key={i} className="hover:bg-gray-50 dark:hover:bg-[#0B0F19] transition-colors">
                  <td className="py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                        {s.name.charAt(0)}
                      </div>
                      <span className="font-medium text-gray-900 dark:text-white">{s.name}</span>
                    </div>
                  </td>
                  <td className="py-4 hidden md:table-cell text-gray-600 dark:text-gray-400">{s.course}</td>
                  <td className="py-4 hidden md:table-cell">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-200 dark:bg-[#2B3544] rounded-full h-2 w-24">
                        <div className="bg-indigo-500 h-2 rounded-full" style={{ width: `${s.progress}%` }} />
                      </div>
                      <span className="text-xs text-gray-500 dark:text-gray-400">{s.progress}%</span>
                    </div>
                  </td>
                  <td className="py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${s.status === 'Active' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'}`}>
                      {s.status}
                    </span>
                  </td>
                  <td className="py-4 text-right">
                    <button className="p-2 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 rounded-lg transition-colors">
                      <FiMail size={16} />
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
