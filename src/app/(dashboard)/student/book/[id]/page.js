'use client';

import { useState, use } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FiArrowLeft, FiCalendar, FiClock, FiCheckCircle, FiCreditCard, FiLock, FiRepeat } from 'react-icons/fi';

const DAYS_OF_WEEK = [
  { id: 0, label: 'Sun' },
  { id: 1, label: 'Mon' },
  { id: 2, label: 'Tue' },
  { id: 3, label: 'Wed' },
  { id: 4, label: 'Thu' },
  { id: 5, label: 'Fri' },
  { id: 6, label: 'Sat' },
];

export default function BookSessionPage({ params }) {
  const unwrappedParams = use(params);
  const coachId = unwrappedParams.id;
  const router = useRouter();

  const [step, setStep] = useState(1);
  const [bookingType, setBookingType] = useState('recurring'); // 'one-time' or 'recurring'
  
  // One-time state
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  
  // Recurring state
  const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0]);
  const [endDate, setEndDate] = useState('');
  const [selectedDays, setSelectedDays] = useState([]); 
  
  // Shared state
  const [selectedTime, setSelectedTime] = useState('');
  
  // Simulated coach data
  const coach = {
    name: 'David Rodriguez',
    title: 'Mobile App Developer',
    rate: 100000,
    billingType: 'flat_rate', 
    packageDetails: {
      durationMonths: 3,
      daysPerWeek: 2
    },
    image: 'D',
    color: 'from-orange-500 to-red-600'
  };

  const handleConfirm = (e) => {
    e.preventDefault();
    setStep(3); // Success step
  };

  const toggleDay = (dayId) => {
    if (selectedDays.includes(dayId)) {
      setSelectedDays(selectedDays.filter(d => d !== dayId));
    } else {
      // If flat_rate, enforce max days
      if (coach.billingType === 'flat_rate' && selectedDays.length >= coach.packageDetails.daysPerWeek) {
        return; // Don't allow selecting more than the package limit
      }
      setSelectedDays([...selectedDays, dayId]);
    }
  };

  // Helper to auto-calculate end date for flat rate
  const getCalculatedEndDate = () => {
    if (coach.billingType === 'flat_rate' && startDate) {
      const d = new Date(startDate);
      d.setMonth(d.getMonth() + coach.packageDetails.durationMonths);
      return d.toISOString().split('T')[0];
    }
    return endDate;
  };
  
  const effectiveEndDate = coach.billingType === 'flat_rate' ? getCalculatedEndDate() : endDate;

  // Helper to calculate total sessions for recurring bookings
  const calculateTotalSessions = () => {
    if (bookingType === 'one-time') return 1;
    if (!startDate || !effectiveEndDate || selectedDays.length === 0) return 0;

    let count = 0;
    let current = new Date(startDate);
    const end = new Date(effectiveEndDate);
    
    // Safety check to prevent infinite loops if dates are invalid
    if (current > end) return 0;

    while (current <= end) {
      if (selectedDays.includes(current.getDay())) {
        count++;
      }
      current.setDate(current.getDate() + 1);
    }
    return count;
  };

  const totalSessions = calculateTotalSessions();
  const totalPrice = coach.billingType === 'hourly' ? (totalSessions * coach.rate) : coach.rate;
  
  // Validation for Step 1
  const isStep1Valid = () => {
    if (!selectedTime) return false;
    if (bookingType === 'one-time') {
      return !!selectedDate;
    } else {
      const isValidDateRange = !!startDate && !!effectiveEndDate && new Date(startDate) <= new Date(effectiveEndDate);
      const isDaysValid = coach.billingType === 'flat_rate' 
        ? selectedDays.length === coach.packageDetails.daysPerWeek 
        : selectedDays.length > 0;
      return isValidDateRange && isDaysValid;
    }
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
              
              {/* Booking Type Toggle */}
              {coach.billingType === 'hourly' && (
                <div className="flex p-1 bg-gray-100 dark:bg-[#0B0F19] rounded-xl mb-8">
                  <button 
                    onClick={() => setBookingType('one-time')}
                    className={`flex-1 py-2.5 text-sm font-medium rounded-lg flex items-center justify-center gap-2 transition-all ${
                      bookingType === 'one-time' ? 'bg-white dark:bg-[#1A2332] text-indigo-600 dark:text-indigo-400 shadow-sm' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
                    }`}
                  >
                    <FiCalendar /> One-Time
                  </button>
                  <button 
                    onClick={() => setBookingType('recurring')}
                    className={`flex-1 py-2.5 text-sm font-medium rounded-lg flex items-center justify-center gap-2 transition-all ${
                      bookingType === 'recurring' ? 'bg-white dark:bg-[#1A2332] text-indigo-600 dark:text-indigo-400 shadow-sm' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
                    }`}
                  >
                    <FiRepeat /> Recurring Schedule
                  </button>
                </div>
              )}
              
              {coach.billingType === 'flat_rate' && (
                <div className="mb-6 p-4 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-100 dark:border-indigo-500/20">
                  <h4 className="font-bold text-indigo-800 dark:text-indigo-300 mb-1 flex items-center gap-2">
                    <FiCheckCircle />
                    Program Details
                  </h4>
                  <p className="text-sm text-indigo-700 dark:text-indigo-400">
                    This is a <strong>{coach.packageDetails.durationMonths}-month</strong> flat rate program. You will meet <strong>{coach.packageDetails.daysPerWeek} days</strong> a week.
                  </p>
                </div>
              )}

              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                <FiCalendar className="text-indigo-500" />
                {bookingType === 'one-time' ? 'Select Date & Time' : 'Set Up Your Schedule'}
              </h2>
              
              <div className="space-y-6">
                
                {bookingType === 'one-time' ? (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Select Date</label>
                    <input 
                      type="date" 
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-[#0B0F19] border border-gray-200 dark:border-[#2B3544] text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                    />
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Start Date</label>
                        <input 
                          type="date" 
                          value={startDate}
                          onChange={(e) => setStartDate(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-[#0B0F19] border border-gray-200 dark:border-[#2B3544] text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">End Date</label>
                        <input 
                          type="date" 
                          value={effectiveEndDate}
                          onChange={(e) => setEndDate(e.target.value)}
                          min={startDate}
                          disabled={coach.billingType === 'flat_rate'}
                          className={`w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-[#2B3544] text-gray-900 dark:text-white outline-none transition-all ${
                            coach.billingType === 'flat_rate' ? 'bg-gray-100 dark:bg-[#1A2332] opacity-70 cursor-not-allowed' : 'bg-gray-50 dark:bg-[#0B0F19] focus:ring-2 focus:ring-indigo-500'
                          }`}
                        />
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex justify-between items-end mb-2">
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                          Which days?
                        </label>
                        {coach.billingType === 'flat_rate' && (
                          <span className={`text-xs font-medium ${selectedDays.length === coach.packageDetails.daysPerWeek ? 'text-green-500' : 'text-amber-500'}`}>
                            Selected: {selectedDays.length} / {coach.packageDetails.daysPerWeek} days
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {DAYS_OF_WEEK.map(day => (
                          <button
                            key={day.id}
                            onClick={() => toggleDay(day.id)}
                            className={`w-12 h-12 rounded-full flex items-center justify-center text-sm font-medium transition-all border ${
                              selectedDays.includes(day.id)
                                ? 'bg-indigo-600 border-indigo-600 text-white shadow-md'
                                : 'bg-gray-50 dark:bg-[#0B0F19] border-gray-200 dark:border-[#2B3544] text-gray-600 dark:text-gray-400 hover:border-indigo-300'
                            }`}
                          >
                            {day.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                <div className="pt-4 border-t border-gray-100 dark:border-[#2B3544]">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {bookingType === 'one-time' ? 'Select Time' : 'Time for all selected days'}
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                    {['09:00 AM', '10:30 AM', '12:00 PM', '01:00 PM', '02:30 PM', '04:00 PM', '06:00 PM'].map(time => (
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
                  disabled={!isStep1Valid()}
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
                <div className="flex justify-between items-start gap-4">
                  <span className="text-gray-500 shrink-0">Type</span>
                  <span className="font-medium text-gray-900 dark:text-white text-right">
                    {bookingType === 'one-time' ? 'One-Time Session' : 'Recurring Schedule'}
                  </span>
                </div>
                
                {bookingType === 'one-time' ? (
                  <div className="flex justify-between items-start gap-4">
                    <span className="text-gray-500 shrink-0">Date</span>
                    <span className="font-medium text-gray-900 dark:text-white text-right">{selectedDate || 'Select a date'}</span>
                  </div>
                ) : (
                  <>
                    <div className="flex justify-between items-start gap-4">
                      <span className="text-gray-500 shrink-0">Period</span>
                      <span className="font-medium text-gray-900 dark:text-white text-right">
                        {startDate ? startDate : '...'} to {effectiveEndDate ? effectiveEndDate : '...'}
                      </span>
                    </div>
                    <div className="flex justify-between items-start gap-4">
                      <span className="text-gray-500 shrink-0">Days</span>
                      <span className="font-medium text-gray-900 dark:text-white text-right">
                        {selectedDays.length > 0 
                          ? selectedDays.map(d => DAYS_OF_WEEK.find(dw => dw.id === d).label).join(', ') 
                          : 'None selected'}
                      </span>
                    </div>
                  </>
                )}

                <div className="flex justify-between items-start gap-4">
                  <span className="text-gray-500 shrink-0">Time</span>
                  <span className="font-medium text-gray-900 dark:text-white text-right">{selectedTime || 'Select a time'}</span>
                </div>
                
                <div className="flex justify-between items-start gap-4">
                  <span className="text-gray-500 shrink-0">Total Sessions</span>
                  <span className="font-medium text-gray-900 dark:text-white text-right">{totalSessions} (1 hr each)</span>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100 dark:border-[#2B3544] flex justify-between items-center">
                <span className="font-bold text-gray-900 dark:text-white">Total</span>
                <div className="text-right">
                  <span className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">₦{totalPrice.toLocaleString()}</span>
                  {coach.billingType === 'hourly' && bookingType === 'recurring' && (
                    <div className="text-xs text-gray-500">₦{coach.rate.toLocaleString()}/hr × {totalSessions} hrs</div>
                  )}
                  {coach.billingType === 'flat_rate' && (
                    <div className="text-xs text-gray-500">Flat rate for entire program</div>
                  )}
                </div>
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
              <p className="text-gray-600 dark:text-gray-300 text-sm mb-2">
                <span className="font-semibold">{totalSessions} Hour(s)</span> of Mentorship with <span className="font-semibold">{coach.name}</span>
              </p>
              
              {bookingType === 'one-time' ? (
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  {selectedDate} at {selectedTime}
                </p>
              ) : (
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  Every {selectedDays.map(d => DAYS_OF_WEEK.find(dw => dw.id === d).label).join(', ')} at {selectedTime} 
                  <br/>From {startDate} to {effectiveEndDate}
                </p>
              )}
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
                Pay ₦{totalPrice.toLocaleString()}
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
          
          <div className="text-gray-600 dark:text-gray-300 mb-8">
            <p className="mb-2">Your {bookingType === 'one-time' ? 'session' : 'schedule'} with {coach.name} is confirmed.</p>
            {bookingType === 'recurring' && (
              <p className="text-sm font-medium bg-gray-100 dark:bg-[#1A2332] p-3 rounded-xl mt-4">
                You booked {totalSessions} sessions from {startDate} to {effectiveEndDate} at {selectedTime}.
              </p>
            )}
            <p className="mt-4 text-sm">You will receive an email with the video call link shortly.</p>
          </div>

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
