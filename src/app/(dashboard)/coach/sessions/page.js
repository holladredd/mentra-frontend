'use client';

import { useRouter } from 'next/navigation';
import { FiVideo, FiClock, FiPlay, FiUsers, FiCalendar, FiGrid } from 'react-icons/fi';
import Link from 'next/link';
import Swal from 'sweetalert2';
import { coachSessions, coachClassrooms } from '../../../../lib/data';

export default function CoachSessionsPage() {
  const router = useRouter();

  // Enrich sessions with classroom reference
  const enrichedSessions = coachSessions.map(session => ({
    ...session,
    classroom: coachClassrooms.find(c => c.id === session.classroomId),
  }));

  const handleStartSession = (session) => {
    Swal.fire({
      title: 'Starting Session...',
      html: `Opening classroom for <strong>${session.title}</strong> with <strong>${session.student}</strong>...`,
      timer: 2000,
      timerProgressBar: true,
      didOpen: () => Swal.showLoading(),
    }).then(result => {
      if (result.dismiss === Swal.DismissReason.timer) {
        // Navigate to classroom by classroomId so it shows the course context
        router.push(`/coach/classroom/${session.classroomId}`);
      }
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">My Sessions</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-2">View and start your scheduled student sessions.</p>
        </div>
        <button className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-medium transition-colors shadow-sm self-start">
          <FiCalendar size={16} /> Schedule Session
        </button>
      </div>

      <div className="space-y-4">
        {enrichedSessions.map((session) => (
          <div key={session.id} className="glass p-5 sm:p-6 rounded-2xl card-hover flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-indigo-100 dark:bg-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400 flex-shrink-0">
                <FiVideo size={22} />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">{session.title}</h3>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1">
                  <span className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1">
                    <FiUsers size={13} /> {session.student}
                  </span>
                  <span className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1">
                    <FiClock size={13} /> {session.time}
                  </span>
                  {/* Classroom badge — links to the classroom this session belongs to */}
                  {session.classroom && (
                    <Link
                      href="/coach/classrooms"
                      className="flex items-center gap-1 text-xs text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10 px-2 py-0.5 rounded-full hover:bg-indigo-100 dark:hover:bg-indigo-500/20 transition-colors"
                    >
                      <FiGrid size={11} /> {session.classroom.name}
                    </Link>
                  )}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${session.status === 'upcoming' ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-400' : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'}`}>
                {session.status.charAt(0).toUpperCase() + session.status.slice(1)}
              </span>
              {session.status === 'upcoming' && (
                <button
                  onClick={() => handleStartSession(session)}
                  className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-medium transition-colors"
                >
                  <FiPlay size={14} /> Start
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
