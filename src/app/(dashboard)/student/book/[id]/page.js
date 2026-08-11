'use client';

import { useState, use } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FiArrowLeft, FiCalendar, FiClock, FiCheckCircle, FiCreditCard, FiLock } from 'react-icons/fi';

export default function BookSessionPage({ params }) {
  const unwrappedParams = use(params);
  const coachId = unwrappedParams.id;
  const router = useRouter();

  const [step, setStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState('2023-11-20');
  const [selectedTime, setSelectedTime] = useState('');
  
  // Simulated coach data
  const coach = {
    name: 'Sarah Jenkins',
    title: 'Senior Frontend Developer',
    hourlyRate: 45,
    image: 'S',
    color: 'from-blue-500 to-indigo-600'
  };

  const handleConfirm = (e) => {
    e.preventDefault();
    setStep(3); // Success step
    // In a real app, this would hit a payment gateway and API to book the session
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-20">
      {/* Back Button */}
      {step < 3 && (
        <Link href={`/student/coach/${coachId}`} className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400 transition-colors">
          <FiArrowLeft className="mr-2" size={16} />
          Back to Profile
        </Link>
      )}

      {step === 1 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-6">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Book a Session</h1>
            
            <div className="glass rounded-2xl p-6 md:p-8">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                <FiCalendar className="text-indigo-500" />
                Select Date & Time
              </h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Select Date</label>
                  <input 
                    type="date" 
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-[#0B0F19] border border-gray-200 dark:border-[#2B3544] text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Select Time</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {['09:00 AM', '10:30 AM', '01:00 PM', '02:30 PM', '04:00 PM'].map(time => (
                      <button
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`px-4 py-3 rounded-xl text-sm font-medium transition-all border ${
                          selectedTime === time
                            ? 'bg-indigo-600 border-indigo-600 text-white shadow-md'
                            : 'bg-white dark:bg-[#1A2332] border-gray-200 dark:border-[#2B3544] text-gray-700 dark:text-gray-300 hover:border-indigo-300 dark:hover:border-indigo-700'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-gray-100 dark:border-[#2B3544] flex justify-end">
                <button
                  disabled={!selectedTime}
                  onClick={() => setStep(2)}
                  className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium rounded-xl transition-all shadow-md active:scale-95"
                >
                  Continue to Payment
                </button>
              </div>
            </div>
          </div>

          {/* Booking Summary Sidebar */}
          <div className="space-y-6">
            <div className="glass rounded-2xl p-6 sticky top-24">
              <h3 className="font-bold text-gray-900 dark:text-white mb-4 pb-4 border-b border-gray-100 dark:border-[#2B3544]">Booking Summary</h3>
              
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${coach.color} flex items-center justify-center text-white font-bold text-lg shrink-0`}>
                  {coach.image}
                </div>
                <div>
                  <p className="font-bold text-gray-900 dark:text-white text-sm">{coach.name}</p>
                  <p className="text-xs text-gray-500">{coach.title}</p>
                </div>
              </div>

              <div className="space-y-3 mb-6 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Duration</span>
                  <span className="font-medium text-gray-900 dark:text-white">1 Hour</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Date</span>
                  <span className="font-medium text-gray-900 dark:text-white">{selectedDate || 'Select a date'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Time</span>
                  <span className="font-medium text-gray-900 dark:text-white">{selectedTime || 'Select a time'}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100 dark:border-[#2B3544] flex justify-between items-center">
                <span className="font-bold text-gray-900 dark:text-white">Total</span>
                <span className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">${coach.hourlyRate}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="max-w-2xl mx-auto space-y-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white text-center">Checkout</h1>
          
          <form onSubmit={handleConfirm} className="glass rounded-2xl p-6 md:p-8">
            <div className="mb-6 pb-6 border-b border-gray-100 dark:border-[#2B3544]">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2 mb-2">
                <FiClock className="text-indigo-500" />
                Session Details
              </h2>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                1 Hour Mentorship with <span className="font-semibold">{coach.name}</span>
              </p>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                {selectedDate} at {selectedTime}
              </p>
            </div>

            <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2 mb-4">
              <FiCreditCard className="text-indigo-500" />
              Payment Details
            </h2>
            
            <div className="space-y-4 mb-8">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Card Number</label>
                <input required type="text" placeholder="0000 0000 0000 0000" className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-[#0B0F19] border border-gray-200 dark:border-[#2B3544] text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Expiry Date</label>
                  <input required type="text" placeholder="MM/YY" className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-[#0B0F19] border border-gray-200 dark:border-[#2B3544] text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">CVC</label>
                  <input required type="text" placeholder="123" className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-[#0B0F19] border border-gray-200 dark:border-[#2B3544] text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Name on Card</label>
                <input required type="text" placeholder="John Doe" className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-[#0B0F19] border border-gray-200 dark:border-[#2B3544] text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all" />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-6 py-3 w-full sm:w-auto bg-gray-100 hover:bg-gray-200 dark:bg-[#1A2332] dark:hover:bg-[#2B3544] text-gray-700 dark:text-gray-300 font-medium rounded-xl transition-all"
              >
                Back
              </button>
              <button
                type="submit"
                className="px-8 py-3 w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-all shadow-lg flex items-center justify-center gap-2"
              >
                <FiLock size={16} />
                Pay ${coach.hourlyRate}
              </button>
            </div>
          </form>
        </div>
      )}

      {step === 3 && (
        <div className="max-w-md mx-auto text-center py-12">
          <div className="w-20 h-20 bg-green-100 dark:bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <FiCheckCircle size={40} />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Booking Confirmed!</h1>
          <p className="text-gray-600 dark:text-gray-300 mb-8">
            Your session with {coach.name} is booked for {selectedDate} at {selectedTime}. You will receive an email with the video call link shortly.
          </p>
          <div className="flex flex-col gap-3">
            <Link href="/student/classes" className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl transition-all shadow-md">
              View My Schedule
            </Link>
            <Link href="/student" className="px-6 py-3 text-indigo-600 dark:text-indigo-400 font-medium hover:underline">
              Return to Dashboard
            </Link>
          </div>
        </div>
      )}

    </div>
  );
}
