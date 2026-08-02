'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../../hooks/useAuth';

export default function LoginPage() {
  const router = useRouter();
  const { demoLogin } = useAuth();
  
  const handleDemoLogin = (role) => {
    demoLogin(role);
    router.push(`/${role}`);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      {/* Background blobs for auth pages */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500/20 dark:bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-20 w-72 h-72 bg-purple-500/20 dark:bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-md glass rounded-3xl p-10 relative z-10">
        <div className="mb-8 text-center">
          <Link href="/" className="inline-block text-3xl font-extrabold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-2">
            Mentra
          </Link>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Welcome back</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-2">Please enter your details to sign in.</p>
        </div>
      
      <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Email</label>
          <input 
            type="email" 
            className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-900/50 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
            placeholder="Enter your email"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Password</label>
          <input 
            type="password" 
            className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-900/50 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
            placeholder="••••••••"
          />
        </div>
        
        <button 
          onClick={() => handleDemoLogin('student')}
          className="w-full text-center py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors mt-6"
        >
          Sign In as Student
        </button>
        <button 
          onClick={() => handleDemoLogin('coach')}
          className="w-full text-center py-2 px-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-colors"
        >
          Sign In as Coach
        </button>
        <button 
          onClick={() => handleDemoLogin('admin')}
          className="w-full text-center py-2 px-4 bg-gray-800 hover:bg-gray-900 text-white rounded-lg font-medium transition-colors"
        >
          Sign In as Admin
        </button>
      </form>
      
      <p className="text-center mt-6 text-gray-600 dark:text-gray-400">
        Don't have an account?{' '}
        <Link href="/register" className="text-blue-600 dark:text-blue-400 hover:underline font-medium">
          Sign up
        </Link>
      </p>
      
      <div className="mt-8 text-center">
        <Link href="/" className="text-sm text-gray-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
          &larr; Back to home
        </Link>
      </div>
    </div>
    </div>
  );
}
