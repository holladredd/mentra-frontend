'use client';

import { useState } from 'react';
import { FiSend, FiArrowLeft, FiSearch } from 'react-icons/fi';

const contacts = [
  { id: 1, name: 'Sarah K.', role: 'Coach', lastMsg: 'See you tomorrow!', time: '2m ago', unread: 2 },
  { id: 2, name: 'Mark J.', role: 'Coach', lastMsg: 'Great progress this week.', time: '1h ago', unread: 0 },
  { id: 3, name: 'Lisa T.', role: 'Coach', lastMsg: 'Assignment submitted ✓', time: '3h ago', unread: 1 },
];

export default function StudentMessagesPage() {
  const [selected, setSelected] = useState(null);
  const [message, setMessage] = useState('');

  return (
    <div className="space-y-6">
      {/* Page Header — only shown when no chat is open on mobile */}
      <div className={`mb-4 ${selected ? 'hidden md:block' : 'block'}`}>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Messages</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Chat with your coaches.</p>
      </div>

      <div className="glass rounded-2xl overflow-hidden flex flex-col md:flex-row" style={{ height: 'calc(100vh - 220px)', minHeight: '480px' }}>
        
        {/* ── Contact List ── */}
        <div className={`
          flex-shrink-0 w-full md:w-72 border-b md:border-b-0 md:border-r border-gray-200 dark:border-[#2B3544]
          flex flex-col
          ${selected ? 'hidden md:flex' : 'flex'}
        `}>
          {/* Search */}
          <div className="p-4 border-b border-gray-100 dark:border-[#2B3544]">
            <div className="relative">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={15} />
              <input
                type="text"
                placeholder="Search conversations..."
                className="w-full pl-9 pr-4 py-2 rounded-xl bg-gray-100 dark:bg-[#0B0F19] text-gray-900 dark:text-white text-sm outline-none border border-transparent focus:border-indigo-500 transition-all"
              />
            </div>
          </div>

          {/* Contact Items */}
          <div className="overflow-y-auto flex-1">
            {contacts.map((c) => (
              <button
                key={c.id}
                onClick={() => setSelected(c)}
                className={`w-full flex items-center gap-3 p-4 text-left hover:bg-gray-50 dark:hover:bg-[#0B0F19] transition-colors border-b border-gray-50 dark:border-[#2B3544]/50 last:border-0
                  ${selected?.id === c.id ? 'bg-indigo-50 dark:bg-indigo-500/10' : ''}`}
              >
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold flex-shrink-0 text-base shadow-sm">
                  {c.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center">
                    <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">{c.name}</p>
                    <span className="text-xs text-gray-400 ml-2 flex-shrink-0">{c.time}</span>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 truncate mt-0.5">{c.lastMsg}</p>
                </div>
                {c.unread > 0 && (
                  <span className="w-5 h-5 rounded-full bg-indigo-600 text-white text-xs font-bold flex items-center justify-center flex-shrink-0">
                    {c.unread}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* ── Chat Area ── */}
        <div className={`
          flex-1 flex flex-col min-w-0
          ${selected ? 'flex' : 'hidden md:flex'}
        `}>
          {selected ? (
            <>
              {/* Chat Header */}
              <div className="p-4 border-b border-gray-200 dark:border-[#2B3544] flex items-center gap-3">
                {/* Back button — mobile only */}
                <button
                  onClick={() => setSelected(null)}
                  className="md:hidden p-1.5 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-[#2B3544] transition-colors flex-shrink-0"
                >
                  <FiArrowLeft size={20} />
                </button>
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold flex-shrink-0">
                  {selected.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white text-sm">{selected.name}</h3>
                  <p className="text-xs text-green-500">Online</p>
                </div>
              </div>

              {/* Messages area */}
              <div className="flex-1 overflow-y-auto p-4 flex flex-col justify-end gap-3">
                {/* Dummy incoming message */}
                <div className="flex items-end gap-2 max-w-xs">
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                    {selected.name.charAt(0)}
                  </div>
                  <div className="bg-gray-100 dark:bg-[#2B3544] rounded-2xl rounded-bl-none px-4 py-2.5 text-sm text-gray-900 dark:text-white">
                    {selected.lastMsg}
                  </div>
                </div>
              </div>

              {/* Input */}
              <div className="p-4 border-t border-gray-200 dark:border-[#2B3544] flex gap-3 items-center">
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 dark:border-[#2B3544] bg-white/50 dark:bg-[#0B0F19] text-gray-900 dark:text-white text-sm outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                />
                <button
                  disabled={!message.trim()}
                  className="p-3 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white rounded-xl transition-colors flex-shrink-0"
                >
                  <FiSend size={16} />
                </button>
              </div>
            </>
          ) : (
            /* Empty state — desktop only */
            <div className="flex-1 hidden md:flex flex-col items-center justify-center text-center p-8 gap-4">
              <div className="w-16 h-16 rounded-2xl bg-indigo-100 dark:bg-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                <FiSend size={28} />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Select a conversation</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">Pick a coach from the left to start chatting</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
