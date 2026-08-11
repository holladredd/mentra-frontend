'use client';

import { useState, use } from 'react';
import Link from 'next/link';
import { FiArrowLeft, FiStar, FiClock, FiMapPin, FiMessageSquare, FiCalendar, FiCheckCircle, FiAward, FiPlayCircle } from 'react-icons/fi';

import { dummyCoaches } from '../../../../../lib/data';
import Swal from 'sweetalert2';

export default function CoachProfilePage({ params }) {
  const unwrappedParams = use(params);
  const coachId = parseInt(unwrappedParams.id, 10);
  const coach = dummyCoaches.find(c => c.id === coachId) || dummyCoaches[0];

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    Swal.fire({
      icon: 'success',
      title: 'Review Submitted!',
      text: 'Thank you for your feedback. Your review will be visible once approved.',
      confirmButtonColor: '#4F46E5',
    });
    e.target.reset();
  };

  return (
    <div className="space-y-6 pb-20 max-w-5xl mx-auto">
      
      {/* Back Button */}
      <Link href="/student/find-coach" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400 transition-colors">
        <FiArrowLeft className="mr-2" size={16} />
        Back to Search
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Content Area */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Header Card */}
          <div className="glass rounded-2xl p-6 md:p-8 relative overflow-hidden">
            {/* Decorative background blob */}
            <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${coach.color} rounded-full opacity-5 blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none`}></div>
            
            <div className="flex flex-col sm:flex-row items-start gap-6 relative z-10">
              <div className={`w-24 h-24 rounded-2xl bg-gradient-to-br ${coach.color} flex items-center justify-center text-white font-bold text-4xl shadow-lg shrink-0`}>
                {coach.image}
              </div>
              
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{coach.name}</h1>
                  <FiCheckCircle className="text-blue-500" size={20} title="Verified Coach" />
                </div>
                <p className="text-gray-600 dark:text-gray-300 font-medium mb-3">{coach.title}</p>
                
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                  <div className="flex items-center gap-1">
                    <FiStar className="text-amber-400 fill-amber-400" size={16} />
                    <span className="font-bold text-gray-900 dark:text-white">{coach.rating}</span>
                    <span>({coach.reviews} reviews)</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <FiMapPin size={16} />
                    <span>{coach.location}</span>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2 mt-5">
                  {coach.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 text-xs font-medium border border-indigo-100 dark:border-indigo-500/20">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* About Section */}
          <div className="glass rounded-2xl p-6 md:p-8">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">About Me</h2>
            <div className="prose prose-indigo dark:prose-invert max-w-none">
              <p className="text-gray-600 dark:text-gray-300 whitespace-pre-line leading-relaxed">
                {coach.about}
              </p>
            </div>
          </div>

          {/* Curriculum / Offerings */}
          <div className="glass rounded-2xl p-6 md:p-8">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Popular Sessions</h2>
            <div className="space-y-4">
              {coach.curriculum.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 rounded-xl border border-gray-100 dark:border-[#2B3544] hover:border-indigo-500/30 dark:hover:border-indigo-500/30 transition-colors bg-white/50 dark:bg-[#0B0F19]/50">
                  <div className="flex items-start gap-4">
                    <div className="mt-1 text-indigo-600 dark:text-indigo-400">
                      <FiPlayCircle size={20} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white">{item.title}</h4>
                      <div className="flex items-center gap-3 text-xs text-gray-500 mt-1">
                        <span className="flex items-center gap-1"><FiClock size={12}/> {item.duration}</span>
                        <span className="px-2 py-0.5 rounded bg-gray-100 dark:bg-[#2B3544]">{item.level}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Reviews */}
          <div className="glass rounded-2xl p-6 md:p-8">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Student Reviews</h2>
            <div className="space-y-6">
              {coach.reviewsList.map(review => (
                <div key={review.id} className="border-b border-gray-100 dark:border-[#2B3544] pb-6 last:border-0 last:pb-0">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-[#2B3544] flex items-center justify-center text-xs font-bold text-gray-500">
                        {review.author.charAt(0)}
                      </div>
                      <div>
                        <p className="font-semibold text-sm text-gray-900 dark:text-white">{review.author}</p>
                        <p className="text-xs text-gray-500">{review.date}</p>
                      </div>
                    </div>
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <FiStar key={i} size={14} className={i < review.rating ? "text-amber-400 fill-amber-400" : "text-gray-300 dark:text-gray-600"} />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">{review.text}</p>
                </div>
              ))}
            </div>

            {/* Leave a Review Form - Only show if student has trained with this coach */}
            {coach.hasTrained && (
              <div className="mt-8 pt-8 border-t border-gray-100 dark:border-[#2B3544]">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Leave a Review</h3>
                <form onSubmit={handleReviewSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Rating</label>
                    <select className="w-full px-4 py-2.5 rounded-xl bg-gray-50 dark:bg-[#0B0F19] border border-gray-200 dark:border-[#2B3544] text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-indigo-500" required>
                      <option value="5">5 - Excellent</option>
                      <option value="4">4 - Good</option>
                      <option value="3">3 - Average</option>
                      <option value="2">2 - Fair</option>
                      <option value="1">1 - Poor</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Review</label>
                    <textarea 
                      rows="3" 
                      className="w-full px-4 py-2.5 rounded-xl bg-gray-50 dark:bg-[#0B0F19] border border-gray-200 dark:border-[#2B3544] text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                      placeholder="Share your experience..."
                      required
                    ></textarea>
                  </div>
                  <button type="submit" className="px-6 py-2.5 bg-gray-900 hover:bg-gray-800 dark:bg-indigo-600 dark:hover:bg-indigo-700 text-white font-medium rounded-xl transition-all shadow-sm">
                    Submit Review
                  </button>
                </form>
              </div>
            )}
          </div>

        </div>

        {/* Sticky Sidebar */}
        <div className="space-y-6">
          <div className="glass rounded-2xl p-6 sticky top-24">
            <div className="text-center pb-6 border-b border-gray-100 dark:border-[#2B3544]">
              <p className="text-gray-500 dark:text-gray-400 text-sm mb-1">{coach.billingType === 'hourly' ? 'Hourly Rate' : 'Flat Session Rate'}</p>
              <h3 className="text-4xl font-bold text-gray-900 dark:text-white">₦{coach.rate.toLocaleString()}<span className="text-lg text-gray-500 font-medium">{coach.billingType === 'hourly' ? '/hr' : ''}</span></h3>
            </div>
            
            <div className="py-6 space-y-4 border-b border-gray-100 dark:border-[#2B3544]">
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-500 dark:text-gray-400 flex items-center gap-2"><FiAward size={16}/> Experience</span>
                <span className="font-medium text-gray-900 dark:text-white">{coach.experience}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-500 dark:text-gray-400 flex items-center gap-2"><FiUsers size={16}/> Students</span>
                <span className="font-medium text-gray-900 dark:text-white">{coach.studentsTaught}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-500 dark:text-gray-400 flex items-center gap-2"><FiMessageSquare size={16}/> Languages</span>
                <span className="font-medium text-gray-900 dark:text-white">{coach.languages.join(', ')}</span>
              </div>
            </div>

            <div className="pt-6 space-y-3">
              <Link href={`/student/book/${coach.id}`} className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl transition-all shadow-md shadow-indigo-200 dark:shadow-none active:scale-[0.98]">
                <FiCalendar size={18} />
                Book a Session
              </Link>
              <Link href="/student/messages" className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-gray-50 hover:bg-gray-100 dark:bg-[#1A2332] dark:hover:bg-[#2B3544] text-gray-900 dark:text-white font-medium rounded-xl border border-gray-200 dark:border-[#2B3544] transition-all active:scale-[0.98]">
                <FiMessageSquare size={18} />
                Message Coach
              </Link>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

// Temporary hack to import FiUsers since it wasn't at the top
import { FiUsers } from 'react-icons/fi';
