'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { FiHome, FiBook, FiUsers, FiSettings, FiLogOut, FiMenu, FiX, FiMoon, FiSun, FiVideo, FiMessageSquare, FiSearch } from 'react-icons/fi';
import { useState, useEffect } from 'react';
import { useTheme } from '../../hooks/useTheme';
import { useAuth } from '../../hooks/useAuth';

export default function DashboardLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { isDarkMode, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  
  // Enforce role-based access control
  useEffect(() => {
    if (user === null) {
      // For demo, if no user is set, we just stay (or could redirect to login)
      return;
    }
    
    // Redirect logic if they try to access a dashboard they don't own
    if (pathname.startsWith('/student') && user.role !== 'student') {
      router.push(`/${user.role}`);
    } else if (pathname.startsWith('/coach') && user.role !== 'coach') {
      router.push(`/${user.role}`);
    } else if (pathname.startsWith('/admin') && user.role !== 'admin') {
      router.push(`/${user.role}`);
    }
  }, [user, pathname, router]);

  // Determine navigation based on user role
  let navigation = [];
  
  if (user?.role === 'student') {
    navigation = [
      { name: 'Dashboard', href: '/student', icon: FiHome },
      { name: 'Find a Coach', href: '/student/find-coach', icon: FiSearch },
      { name: 'My Classes', href: '/student/classes', icon: FiBook },
      { name: 'Messages', href: '/student/messages', icon: FiMessageSquare },
      { name: 'Settings', href: '/student/settings', icon: FiSettings },
    ];
  } else if (user?.role === 'coach') {
    navigation = [
      { name: 'Dashboard', href: '/coach', icon: FiHome },
      { name: 'My Students', href: '/coach/students', icon: FiUsers },
      { name: 'Sessions', href: '/coach/sessions', icon: FiBook },
      { name: 'Classrooms', href: '/coach/classrooms', icon: FiVideo },
      { name: 'Messages', href: '/coach/messages', icon: FiMessageSquare },
      { name: 'Settings', href: '/coach/settings', icon: FiSettings },
    ];
  } else if (user?.role === 'admin') {
    navigation = [
      { name: 'Dashboard', href: '/admin', icon: FiHome },
      { name: 'User Management', href: '/admin/users', icon: FiUsers },
      { name: 'Platform Settings', href: '/admin/settings', icon: FiSettings },
    ];
  } else {
    // Fallback if no role is set yet (demo mode)
    navigation = [
      { name: 'Student Dashboard', href: '/student', icon: FiHome },
      { name: 'Coach Dashboard', href: '/coach', icon: FiBook },
      { name: 'Admin Dashboard', href: '/admin', icon: FiUsers },
    ];
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0B0F19] flex flex-col md:flex-row transition-colors duration-300">
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between glass border-b-0 sticky top-0 z-50 p-4">
        <Link href="/" className="flex items-center gap-2">
              <Image src="/icon-transparent.png" alt="Mentra" width={42} height={30} className="h-7 w-auto" />
              <span className="font-bold text-lg text-gray-900 dark:text-white">mentra</span>
            </Link>
        <div className="flex items-center space-x-3">
          <button onClick={toggleTheme} className="p-2 text-gray-500 hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400 transition-colors">
            {isDarkMode ? <FiSun size={20} /> : <FiMoon size={20} />}
          </button>
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 text-gray-500 hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400 transition-colors">
            {isMobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Sidebar */}
      <aside className={`
        ${isMobileMenuOpen ? 'block' : 'hidden'} 
        md:block w-full md:w-72 bg-white dark:bg-[#1A2332] border-r border-gray-200 dark:border-[#2B3544] 
        md:h-screen sticky top-0 flex-shrink-0 z-40 transition-all shadow-sm
      `}>
        <div className="p-6 hidden md:flex items-center justify-between border-b border-gray-100 dark:border-[#2B3544]">
          <Link href="/" className="flex items-center gap-2">
            <Image src="/icon-transparent.png" alt="Mentra" width={42} height={30} className="h-7 w-auto" />
            <span className="font-bold text-lg text-gray-900 dark:text-white">mentra</span>
          </Link>
          <button onClick={toggleTheme} className="p-2 rounded-lg bg-gray-100 dark:bg-[#0B0F19] text-gray-500 hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400 transition-all">
            {isDarkMode ? <FiSun size={18} /> : <FiMoon size={18} />}
          </button>
        </div>
        
        <div className="p-6 border-b border-gray-100 dark:border-[#2B3544]">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg shadow-lg">
              {user?.role ? user.role.charAt(0).toUpperCase() : 'U'}
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-900 dark:text-white capitalize">{user?.role || 'User'}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">demo@mentra.com</p>
            </div>
          </div>
        </div>
        
        <nav className="p-4 space-y-2 flex-1 overflow-y-auto">
          <div className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-4 px-3 mt-4">
            Main Menu
          </div>
          
          {navigation.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`
                  group flex items-center px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200
                  ${isActive 
                    ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400 shadow-sm' 
                    : 'text-gray-600 hover:bg-gray-50 hover:text-indigo-600 dark:text-gray-400 dark:hover:bg-[#0B0F19] dark:hover:text-indigo-400'}
                `}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <item.icon className={`mr-3 flex-shrink-0 h-5 w-5 transition-colors duration-200 ${isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-400 group-hover:text-indigo-500'}`} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 mt-auto md:absolute md:bottom-0 md:w-full border-t border-gray-200 dark:border-[#2B3544] bg-white dark:bg-[#1A2332]">
          <button
            onClick={() => {
              logout();
              router.push('/');
            }}
            className="group w-full flex items-center px-4 py-3 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/10 transition-all duration-200"
          >
            <FiLogOut className="mr-3 flex-shrink-0 h-5 w-5 text-red-500 dark:text-red-400 group-hover:text-red-600" />
            Sign Out
          </button>
        </div>
      </aside>
      
      {/* Main Content */}
      <main className="flex-1 overflow-x-hidden relative">
        <div className="p-6 md:p-10 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
