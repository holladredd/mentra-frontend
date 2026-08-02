'use client';

import { useState } from 'react';
import { FiSend } from 'react-icons/fi';

const contacts = [
  { id: 1, name: 'Sarah K.', role: 'Coach', lastMsg: 'See you tomorrow!', time: '2m ago', unread: 2 },
  { id: 2, name: 'Mark J.', role: 'Coach', lastMsg: 'Great progress this week.', time: '1h ago', unread: 0 },
];

export default function StudentMessagesPage() {
  const [selected, setSelected] = useState(contacts[0]);

  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Messages</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-2">Chat with your coaches.</p>
      </div>
      
      <div className="glass rounded-2xl overflow-hidden flex h-[500px]">
        {/* Contacts */}
        <div className="w-1/3 border-r border-gray-200 dark:border-[#2B3544] flex flex-col overflow-y-auto">
          {contacts.map((c) => (
            <button key={c.id} onClick={() => setSelected(c)}
              className={`w-full flex items-center gap-3 p-4 text-left hover:bg-gray-50 dark:hover:bg-[#0B0F19] transition-colors ${selected.id === c.id ? 'bg-indigo-50 dark:bg-indigo-500/10 border-r-2 border-indigo-500' : ''}`}>
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold flex-shrink-0">
                {c.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center">
                  <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">{c.name}</p>
                  <span className="text-xs text-gray-400">{c.time}</span>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 truncate mt-0.5">{c.lastMsg}</p>
              </div>
              {c.unread > 0 && <span className="w-5 h-5 rounded-full bg-indigo-600 text-white text-xs font-bold flex items-center justify-center flex-shrink-0">{c.unread}</span>}
            </button>
          ))}
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          <div className="p-4 border-b border-gray-200 dark:border-[#2B3544]">
            <h3 className="font-semibold text-gray-900 dark:text-white">{selected.name}</h3>
            <p className="text-xs text-gray-400">{selected.role}</p>
          </div>
          <div className="flex-1 p-4 flex items-center justify-center text-gray-400 dark:text-gray-500 text-sm">
            Start a conversation with {selected.name}
          </div>
          <div className="p-4 border-t border-gray-200 dark:border-[#2B3544] flex gap-3">
            <input
              type="text"
              placeholder="Type a message..."
              className="flex-1 px-4 py-2 rounded-xl border border-gray-200 dark:border-[#2B3544] bg-white/50 dark:bg-[#0B0F19] text-gray-900 dark:text-white text-sm outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
            />
            <button className="p-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl transition-colors">
              <FiSend size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
