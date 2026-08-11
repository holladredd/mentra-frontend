'use client';

import { FiBookOpen, FiClock, FiPlay } from 'react-icons/fi';
import { useRouter } from 'next/navigation';
import Swal from 'sweetalert2';

import { studentClasses as classes, dummyCoaches } from '../../../../lib/data';

export default function StudentClassesPage() {
  const router = useRouter();

  const handleJoinClass = (classItem) => {
    // Find the matching coach by name match (uses first name)
    const coach = dummyCoaches.find(c => classItem.coach.startsWith(c.name.split(' ')[0])) || dummyCoaches[0];

    Swal.fire({
      title: 'Joining Video Call...',
      html: `Connecting to <strong>${classItem.title}</strong> with <strong>${classItem.coach}</strong>...`,
      timer: 2000,
      timerProgressBar: true,
      didOpen: () => {
        Swal.showLoading();
      },
    }).then((result) => {
      if (result.dismiss === Swal.DismissReason.timer) {
        router.push(`/student/classroom/${coach.id}`);
      }
    });
  };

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
                <button
                  onClick={() => handleJoinClass(c)}
                  className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-medium transition-colors"
                >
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
