'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { FiArrowRight, FiBookOpen, FiAward, FiUsers } from 'react-icons/fi';

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        {/* Abstract Background Elements */}
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/20 dark:bg-indigo-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/20 dark:bg-purple-600/20 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 relative z-10">
          <motion.div 
            className="text-center max-w-4xl mx-auto"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.h1 
              variants={itemVariants}
              className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8"
            >
              Master Your Craft with{' '}
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-indigo-400 dark:to-purple-500 bg-clip-text text-transparent">
                Mentra
              </span>
            </motion.h1>
            
            <motion.p 
              variants={itemVariants}
              className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-10 leading-relaxed"
            >
              The premier coaching marketplace connecting ambitious students with world-class professionals. Elevate your skills today.
            </motion.p>
            
            <motion.div 
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link 
                href="/register" 
                className="group px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-full transition-all flex items-center justify-center shadow-lg hover:shadow-indigo-500/25"
              >
                Get Started
                <FiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                href="/login" 
                className="px-8 py-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-white font-semibold rounded-full border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-750 transition-all shadow-sm"
              >
                Sign In
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-gray-50/50 dark:bg-[#0f1422] py-24" id="features">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Why Choose Mentra?</h2>
            <p className="text-gray-600 dark:text-gray-400">Everything you need to succeed, all in one platform.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="glass p-8 rounded-2xl card-hover">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mb-6 text-blue-600 dark:text-blue-400">
                <FiUsers size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3">Expert Coaches</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Learn from vetted professionals who have achieved excellence in their respective fields.
              </p>
            </div>
            
            {/* Feature 2 */}
            <div className="glass p-8 rounded-2xl card-hover">
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center mb-6 text-purple-600 dark:text-purple-400">
                <FiBookOpen size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3">Structured Curriculum</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Follow personalized learning paths designed specifically to accelerate your growth.
              </p>
            </div>
            
            {/* Feature 3 */}
            <div className="glass p-8 rounded-2xl card-hover">
              <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/30 rounded-xl flex items-center justify-center mb-6 text-indigo-600 dark:text-indigo-400">
                <FiAward size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3">Verified Certificates</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Earn industry-recognized certificates upon completion to showcase your achievements.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
