'use client';

import { FiBookOpen, FiClock, FiPlay } from 'react-icons/fi';

export default function StudentClassesPage() {
  const classes = [
    { title: 'Advanced React Patterns', coach: 'Sarah K.', time: 'Today, 2:00 PM', status: 'upcoming' },
    { title: 'UI/UX Design Fundamentals', coach: 'Mark J.', time: 'Tomorrow, 10:00 AM', status: 'upcoming' },
    { title: 'Node.js Deep Dive', coach: 'Lisa T.', time: 'Yesterday, 3:00 PM', status: 'completed' },
  ];

  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">My Classes</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-2">View your upcoming and past learning sessions.</p>
      </div>

      <div className="space-y-4">
        {classes.map((c, i) => (
          <div key={i} className="glass p-6 rounded-2xl card-hover flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center space-x-5">
              <div className="w-12 h-12 rounded-xl bg-indigo-100 dark:bg-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400 flex-shrink-0">
                <FiBookOpen size={22} />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">{c.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 flex items-center gap-2">
                  <FiClock size={14} /> {c.time} · with {c.coach}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${c.status === 'upcoming' ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-400' : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'}`}>
                {c.status.charAt(0).toUpperCase() + c.status.slice(1)}
              </span>
              {c.status === 'upcoming' && (
                <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-medium transition-colors">
                  <FiPlay size={14} /> Join
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
