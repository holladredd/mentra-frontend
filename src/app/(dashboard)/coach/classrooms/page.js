'use client';

import { FiVideo, FiUsers, FiPlusCircle } from 'react-icons/fi';

const classrooms = [
  { name: 'Advanced React Patterns', students: 8, schedule: 'Mon, Wed · 2:00 PM', status: 'Active' },
  { name: 'UI/UX Design Fundamentals', students: 4, schedule: 'Tue, Thu · 10:00 AM', status: 'Active' },
];

export default function CoachClassroomsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Classrooms</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-2">Manage your private learning spaces.</p>
        </div>
        <button className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-medium transition-colors shadow-sm">
          <FiPlusCircle size={16} /> New Classroom
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {classrooms.map((room, i) => (
          <div key={i} className="glass p-6 rounded-2xl card-hover">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-indigo-100 dark:bg-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                <FiVideo size={22} />
              </div>
              <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                {room.status}
              </span>
            </div>
            <h3 className="font-bold text-gray-900 dark:text-white text-lg mb-1">{room.name}</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-2 mb-4">
              <FiUsers size={14} /> {room.students} students · {room.schedule}
            </p>
            <button className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-medium transition-colors">
              Enter Classroom
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
