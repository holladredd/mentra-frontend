'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  FiVideo, FiUsers, FiPlusCircle, FiCalendar,
  FiPlay, FiClock, FiChevronDown, FiChevronUp
} from 'react-icons/fi';
import Swal from 'sweetalert2';
import { coachClassrooms, coachSessions } from '../../../../lib/data';

export default function CoachClassroomsPage() {
  const router = useRouter();

  // Track which classrooms have their sessions expanded — default all open
  const [expanded, setExpanded] = useState(
    coachClassrooms.reduce((acc, c) => ({ ...acc, [c.id]: true }), {})
  );

  const toggleExpand = (id) =>
    setExpanded(prev => ({ ...prev, [id]: !prev[id] }));

  // Enrich classrooms with their sessions
  const enriched = coachClassrooms.map(room => ({
    ...room,
    sessions: coachSessions.filter(s => s.classroomId === room.id),
  }));

  const handleStartSession = (session, classroom) => {
    Swal.fire({
      title: 'Starting Session...',
      html: `Opening <strong>${classroom.name}</strong> with <strong>${session.student}</strong>...`,
      timer: 2000,
      timerProgressBar: true,
      didOpen: () => Swal.showLoading(),
    }).then(result => {
      if (result.dismiss === Swal.DismissReason.timer) {
        router.push(`/coach/classroom/${classroom.id}`);
      }
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Classrooms</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-2">
            Manage your courses and their scheduled sessions.
          </p>
        </div>
        <button className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-medium transition-colors shadow-sm self-start">
          <FiPlusCircle size={16} /> New Classroom
        </button>
      </div>

      {/* Classroom Cards */}
      <div className="space-y-6">
        {enriched.map((room) => {
          const isOpen = expanded[room.id];
          const upcoming = room.sessions.filter(s => s.status === 'upcoming');
          const completed = room.sessions.filter(s => s.status === 'completed');

          return (
            <div key={room.id} className="glass rounded-2xl overflow-hidden">
              {/* Classroom Header Row */}
              <div className="flex items-center justify-between p-5 sm:p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-indigo-100 dark:bg-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400 flex-shrink-0">
                    <FiVideo size={22} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h2 className="font-bold text-gray-900 dark:text-white text-lg">{room.name}</h2>
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                        {room.status}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-3 mt-0.5">
                      <span className="flex items-center gap-1"><FiUsers size={13} /> {room.students} students</span>
                      <span className="flex items-center gap-1"><FiCalendar size={13} /> {room.schedule}</span>
                      <span className="text-indigo-600 dark:text-indigo-400 font-medium">{upcoming.length} upcoming</span>
                    </p>
                  </div>
                </div>

                {/* Toggle Sessions */}
                <button
                  onClick={() => toggleExpand(room.id)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-[#2B3544] transition-colors"
                >
                  {isOpen ? <FiChevronUp size={16} /> : <FiChevronDown size={16} />}
                  <span className="hidden sm:inline">{isOpen ? 'Hide' : 'Show'} Sessions</span>
                </button>
              </div>

              {/* Sessions List (collapsible) */}
              {isOpen && (
                <div className="border-t border-gray-100 dark:border-[#2B3544]">
                  {room.sessions.length === 0 ? (
                    <div className="px-6 py-8 text-center text-gray-400 text-sm">
                      No sessions scheduled for this classroom yet.
                    </div>
                  ) : (
                    <div className="divide-y divide-gray-100 dark:divide-[#2B3544]">
                      {room.sessions.map((session) => (
                        <div
                          key={session.id}
                          className="flex items-center justify-between px-5 sm:px-6 py-4 hover:bg-gray-50 dark:hover:bg-[#0B0F19] transition-colors"
                        >
                          {/* Session Info */}
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                              {session.student.charAt(0)}
                            </div>
                            <div>
                              <p className="text-sm font-medium text-gray-900 dark:text-white">{session.student}</p>
                              <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1 mt-0.5">
                                <FiClock size={11} /> {session.time}
                              </p>
                            </div>
                          </div>

                          {/* Status + Action */}
                          <div className="flex items-center gap-2 sm:gap-3">
                            <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                              session.status === 'upcoming'
                                ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-400'
                                : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
                            }`}>
                              {session.status.charAt(0).toUpperCase() + session.status.slice(1)}
                            </span>
                            {session.status === 'upcoming' && (
                              <button
                                onClick={() => handleStartSession(session, room)}
                                className="flex items-center gap-1.5 px-3 sm:px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs sm:text-sm font-medium transition-colors"
                              >
                                <FiPlay size={13} />
                                <span className="hidden sm:inline">Start</span>
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Summary Footer */}
                  <div className="px-6 py-3 bg-gray-50 dark:bg-[#0B0F19] flex items-center justify-between text-xs text-gray-400">
                    <span>{upcoming.length} upcoming · {completed.length} completed</span>
                    <span>{room.sessions.length} total sessions</span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
