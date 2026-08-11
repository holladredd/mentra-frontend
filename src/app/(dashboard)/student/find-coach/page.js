'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FiSearch, FiFilter, FiStar, FiAward, FiClock } from 'react-icons/fi';

const dummyCoaches = [
  {
    id: 1,
    name: 'Sarah Jenkins',
    title: 'Senior Frontend Developer',
    rating: 4.9,
    reviews: 124,
    rate: 15000,
    billingType: 'hourly',
    tags: ['React', 'Next.js', 'Tailwind'],
    image: 'S',
    color: 'from-blue-500 to-indigo-600',
    availability: 'Available Today',
    about: 'I help students master modern web development with a focus on component architecture and performance.'
  },
  {
    id: 2,
    name: 'Mark Taylor',
    title: 'Full Stack Engineer',
    rating: 4.8,
    reviews: 89,
    rate: 150000,
    billingType: 'flat_rate',
    tags: ['Node.js', 'Express', 'MongoDB', 'Python'],
    image: 'M',
    color: 'from-green-500 to-emerald-600',
    availability: 'Available Tomorrow',
    about: 'Backend specialist teaching scalable API design and database architecture for production applications.'
  },
  {
    id: 3,
    name: 'Lisa Chen',
    title: 'UI/UX Designer & Developer',
    rating: 5.0,
    reviews: 215,
    rate: 25000,
    billingType: 'hourly',
    tags: ['Figma', 'CSS', 'Framer Motion'],
    image: 'L',
    color: 'from-purple-500 to-pink-600',
    availability: 'Available Next Week',
    about: 'Bridging the gap between design and code. Learn how to build pixel-perfect, accessible, and animated UIs.'
  },
  {
    id: 4,
    name: 'David Rodriguez',
    title: 'Mobile App Developer',
    rating: 4.7,
    reviews: 62,
    rate: 100000,
    billingType: 'flat_rate',
    tags: ['React Native', 'Swift', 'Kotlin'],
    image: 'D',
    color: 'from-orange-500 to-red-600',
    availability: 'Available Today',
    about: 'Expert in cross-platform mobile development. Build apps that run smoothly on both iOS and Android.'
  },
];

const categories = ['All', 'Frontend', 'Backend', 'UI/UX Design', 'Mobile', 'Data Science'];

export default function FindCoachPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredCoaches = dummyCoaches.filter(coach => {
    const matchesSearch = coach.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          coach.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())) ||
                          coach.title.toLowerCase().includes(searchQuery.toLowerCase());
                          
    // Simple category matching for demo purposes
    if (activeCategory === 'All') return matchesSearch;
    if (activeCategory === 'Frontend') return matchesSearch && coach.tags.some(t => ['React', 'Next.js', 'CSS'].includes(t));
    if (activeCategory === 'Backend') return matchesSearch && coach.tags.some(t => ['Node.js', 'Python'].includes(t));
    if (activeCategory === 'UI/UX Design') return matchesSearch && coach.tags.some(t => ['Figma'].includes(t));
    if (activeCategory === 'Mobile') return matchesSearch && coach.tags.some(t => ['React Native', 'Swift'].includes(t));
    
    return matchesSearch;
  });

  return (
    <div className="space-y-8 pb-10">
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Find a Coach</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-2 max-w-2xl">
            Browse our network of expert coaches. Filter by skills, hourly rate, or availability to find your perfect mentor.
          </p>
        </div>
      </div>

      {/* Search and Filter Bar */}
      <div className="glass p-4 rounded-2xl flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search by name, skill, or role (e.g., 'React', 'Frontend')"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3 rounded-xl bg-gray-50 dark:bg-[#0B0F19] border border-gray-100 dark:border-[#2B3544] text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
          />
        </div>
        <button className="flex items-center justify-center gap-2 px-6 py-3 bg-gray-50 dark:bg-[#0B0F19] hover:bg-gray-100 dark:hover:bg-[#2B3544] border border-gray-100 dark:border-[#2B3544] rounded-xl text-gray-700 dark:text-gray-300 font-medium transition-colors">
          <FiFilter size={18} />
          <span>Filters</span>
        </button>
      </div>

      {/* Categories */}
      <div className="flex overflow-x-auto pb-2 -mx-2 px-2 scrollbar-hide gap-2">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`whitespace-nowrap px-5 py-2 rounded-full text-sm font-medium transition-colors border
              ${activeCategory === category 
                ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm shadow-indigo-200 dark:shadow-none' 
                : 'bg-white dark:bg-[#1A2332] border-gray-200 dark:border-[#2B3544] text-gray-600 dark:text-gray-400 hover:border-indigo-300 dark:hover:border-indigo-700'
              }
            `}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Results Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredCoaches.length > 0 ? (
          filteredCoaches.map((coach) => (
            <div key={coach.id} className="glass rounded-2xl p-6 flex flex-col hover:border-indigo-500/50 transition-colors group">
              <div className="flex items-start gap-4 mb-4">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${coach.color} flex items-center justify-center text-white font-bold text-2xl shadow-lg shrink-0`}>
                  {coach.image}
                </div>
                <div>
                  <h3 className="font-bold text-lg text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {coach.name}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">{coach.title}</p>
                  <div className="flex items-center gap-1 mt-1 text-sm">
                    <FiStar className="text-amber-400 fill-amber-400" size={14} />
                    <span className="font-semibold text-gray-900 dark:text-white">{coach.rating}</span>
                    <span className="text-gray-400">({coach.reviews} reviews)</span>
                  </div>
                </div>
              </div>
              
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-6 flex-1 line-clamp-3">
                {coach.about}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {coach.tags.map(tag => (
                  <span key={tag} className="px-2.5 py-1 rounded-md bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 text-xs font-medium border border-indigo-100 dark:border-indigo-500/20">
                    {tag}
                  </span>
                ))}
              </div>
              
              <div className="pt-4 border-t border-gray-100 dark:border-[#2B3544] flex items-center justify-between mt-auto">
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{coach.billingType === 'hourly' ? 'Hourly Rate' : 'Flat Rate'}</p>
                  <p className="font-bold text-gray-900 dark:text-white">₦{coach.rate.toLocaleString()}<span className="text-xs text-gray-500 font-normal">{coach.billingType === 'hourly' ? '/hr' : '/session'}</span></p>
                </div>
                <Link href={`/student/coach/${coach.id}`} className="px-5 py-2 bg-gray-900 hover:bg-gray-800 dark:bg-indigo-600 dark:hover:bg-indigo-700 text-white text-sm font-medium rounded-xl transition-colors shadow-sm">
                  View Profile
                </Link>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-12 flex flex-col items-center justify-center text-center glass rounded-2xl">
            <div className="w-16 h-16 rounded-full bg-gray-100 dark:bg-[#2B3544] flex items-center justify-center mb-4 text-gray-400">
              <FiSearch size={24} />
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">No coaches found</h3>
            <p className="text-gray-500 dark:text-gray-400 mt-2 max-w-sm">
              We couldn't find any coaches matching "{searchQuery}" in the {activeCategory} category. Try adjusting your search.
            </p>
            <button 
              onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}
              className="mt-6 text-indigo-600 dark:text-indigo-400 font-medium hover:underline"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
