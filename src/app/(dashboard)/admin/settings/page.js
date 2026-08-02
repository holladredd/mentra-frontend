'use client';

import { FiSliders, FiMail, FiGlobe, FiShield } from 'react-icons/fi';

export default function AdminSettingsPage() {
  return (
    <div className="space-y-6 max-w-2xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Platform Settings</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-2">Configure global platform preferences.</p>
      </div>

      {[
        { icon: FiSliders, label: 'General Settings', desc: 'Platform name, logo, and branding.' },
        { icon: FiMail, label: 'Email Configuration', desc: 'SMTP settings and email templates.' },
        { icon: FiGlobe, label: 'Localization', desc: 'Default language, timezone, and currency.' },
        { icon: FiShield, label: 'Security Policies', desc: 'Authentication rules and data retention.' },
      ].map((item, i) => (
        <div key={i} className="glass p-6 rounded-2xl card-hover flex items-center justify-between cursor-pointer">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-indigo-100 dark:bg-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
              <item.icon size={22} />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white">{item.label}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">{item.desc}</p>
            </div>
          </div>
          <span className="text-gray-400 dark:text-gray-500 text-xl">›</span>
        </div>
      ))}
    </div>
  );
}
