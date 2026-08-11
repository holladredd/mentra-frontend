'use client';

import { useState, useEffect, useRef, use } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  FiMic, FiMicOff, FiVideo, FiVideoOff, FiMonitor,
  FiPhoneOff, FiMessageSquare, FiUsers, FiMoreVertical,
  FiMaximize2, FiWifi
} from 'react-icons/fi';
import Swal from 'sweetalert2';
import { dummyCoaches } from '../../../../../lib/data';

export default function ClassroomPage({ params }) {
  const unwrappedParams = use(params);
  const coachId = parseInt(unwrappedParams.id, 10);
  const router = useRouter();

  const coach = dummyCoaches.find(c => c.id === coachId) || dummyCoaches[0];

  const localVideoRef = useRef(null);
  const localStreamRef = useRef(null);

  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isParticipantsOpen, setIsParticipantsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, from: 'coach', text: 'Hey! Glad you could join. Let\'s get started.', time: '2:01 PM' },
  ]);
  const [chatInput, setChatInput] = useState('');
  const [sessionTime, setSessionTime] = useState(0);
  const [permissionError, setPermissionError] = useState(false);

  // Format seconds as HH:MM:SS
  const formatTime = (secs) => {
    const h = Math.floor(secs / 3600).toString().padStart(2, '0');
    const m = Math.floor((secs % 3600) / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${h}:${m}:${s}`;
  };

  // Start local camera
  useEffect(() => {
    let timerInterval;

    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        localStreamRef.current = stream;
        if (localVideoRef.current) {
          localVideoRef.current.srcObject = stream;
        }
        // Start session timer
        timerInterval = setInterval(() => setSessionTime(t => t + 1), 1000);
      } catch (err) {
        setPermissionError(true);
        Swal.fire({
          icon: 'error',
          title: 'Camera Access Denied',
          text: 'Mentra needs access to your camera and microphone to join the classroom. Please enable them in your browser settings.',
          confirmButtonColor: '#4F46E5',
        });
      }
    };

    startCamera();

    return () => {
      clearInterval(timerInterval);
      if (localStreamRef.current) {
        localStreamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const toggleMic = () => {
    if (localStreamRef.current) {
      localStreamRef.current.getAudioTracks().forEach(t => {
        t.enabled = !t.enabled;
      });
      setIsMuted(prev => !prev);
    }
  };

  const toggleVideo = () => {
    if (localStreamRef.current) {
      localStreamRef.current.getVideoTracks().forEach(t => {
        t.enabled = !t.enabled;
      });
      setIsVideoOff(prev => !prev);
    }
  };

  const toggleScreenShare = async () => {
    if (isScreenSharing) {
      // Stop screen share, revert to camera
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      localStreamRef.current = stream;
      if (localVideoRef.current) localVideoRef.current.srcObject = stream;
      setIsScreenSharing(false);
    } else {
      try {
        const screenStream = await navigator.mediaDevices.getDisplayMedia({ video: true });
        localStreamRef.current = screenStream;
        if (localVideoRef.current) localVideoRef.current.srcObject = screenStream;
        setIsScreenSharing(true);
        screenStream.getVideoTracks()[0].onended = () => {
          setIsScreenSharing(false);
        };
      } catch (err) {
        // User cancelled
      }
    }
  };

  const handleLeave = () => {
    Swal.fire({
      title: 'Leave Classroom?',
      text: 'Are you sure you want to end the session?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#EF4444',
      cancelButtonColor: '#4F46E5',
      confirmButtonText: 'Yes, Leave',
    }).then(result => {
      if (result.isConfirmed) {
        if (localStreamRef.current) {
          localStreamRef.current.getTracks().forEach(t => t.stop());
        }
        router.push('/student/classes');
      }
    });
  };

  const sendChatMessage = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    setMessages(prev => [
      ...prev,
      { id: prev.length + 1, from: 'me', text: chatInput.trim(), time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
    ]);
    setChatInput('');
  };

  return (
    <div className="fixed inset-0 bg-[#0A0D14] flex flex-col z-50">

      {/* ── Top Bar ── */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${coach.color} flex items-center justify-center text-white font-bold text-sm shadow`}>
            {coach.image}
          </div>
          <div>
            <p className="text-white font-semibold text-sm">{coach.name}</p>
            <p className="text-gray-400 text-xs">{coach.title}</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 text-green-400 text-xs font-medium">
            <FiWifi size={14} />
            <span>Live</span>
          </div>
          <span className="text-gray-400 text-sm font-mono bg-white/5 px-3 py-1 rounded-lg">
            {formatTime(sessionTime)}
          </span>
        </div>
      </div>

      {/* ── Main Content ── */}
      <div className="flex flex-1 overflow-hidden">

        {/* ── Video Area ── */}
        <div className="flex-1 relative bg-[#0A0D14] overflow-hidden">

          {/* Coach's Video (Placeholder) */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className={`w-full h-full bg-gradient-to-br ${coach.color} opacity-10 absolute inset-0`} />
            <div className="relative z-10 flex flex-col items-center justify-center gap-4 text-center">
              <div className={`w-32 h-32 rounded-3xl bg-gradient-to-br ${coach.color} flex items-center justify-center text-white font-bold text-6xl shadow-2xl`}>
                {coach.image}
              </div>
              <div>
                <p className="text-white text-xl font-bold">{coach.name}</p>
                <p className="text-gray-400 text-sm mt-1">Coach camera connecting...</p>
              </div>
              <div className="flex gap-2 mt-2">
                <span className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>

          {/* Local Video (Picture-in-Picture) */}
          <div className="absolute bottom-4 right-4 w-44 h-32 md:w-56 md:h-40 rounded-2xl overflow-hidden border-2 border-white/20 shadow-2xl bg-gray-900 z-20 group">
            <video
              ref={localVideoRef}
              autoPlay
              muted
              playsInline
              className={`w-full h-full object-cover scale-x-[-1] transition-all ${isVideoOff ? 'opacity-0' : 'opacity-100'}`}
            />
            {isVideoOff && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-800 text-gray-400">
                <FiVideoOff size={24} />
                <p className="text-xs mt-1">Camera Off</p>
              </div>
            )}
            {permissionError && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-800 text-red-400">
                <FiVideoOff size={24} />
                <p className="text-xs mt-1 text-center px-2">No Permission</p>
              </div>
            )}
            <div className="absolute bottom-2 left-2 text-xs text-white bg-black/50 px-2 py-0.5 rounded-md">You</div>
          </div>

          {/* Participants Count */}
          <div className="absolute top-4 left-4 flex items-center gap-2 bg-black/40 backdrop-blur-sm text-white text-xs px-3 py-1.5 rounded-full z-10">
            <FiUsers size={13} />
            2 Participants
          </div>
        </div>

        {/* ── Side Panel (Chat / Participants) ── */}
        {(isChatOpen || isParticipantsOpen) && (
          <div className="w-80 flex-shrink-0 border-l border-white/10 bg-[#10141F] flex flex-col">
            <div className="flex items-center gap-2 p-4 border-b border-white/10">
              <button
                onClick={() => { setIsChatOpen(true); setIsParticipantsOpen(false); }}
                className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${isChatOpen ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:text-white'}`}
              >
                Chat
              </button>
              <button
                onClick={() => { setIsParticipantsOpen(true); setIsChatOpen(false); }}
                className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${isParticipantsOpen ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:text-white'}`}
              >
                People
              </button>
            </div>

            {isChatOpen && (
              <div className="flex flex-col flex-1 overflow-hidden">
                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                  {messages.map(msg => (
                    <div key={msg.id} className={`flex flex-col ${msg.from === 'me' ? 'items-end' : 'items-start'}`}>
                      <div className={`max-w-[85%] px-3 py-2 rounded-2xl text-sm ${msg.from === 'me' ? 'bg-indigo-600 text-white rounded-br-sm' : 'bg-white/10 text-white rounded-bl-sm'}`}>
                        {msg.text}
                      </div>
                      <span className="text-xs text-gray-500 mt-1">{msg.time}</span>
                    </div>
                  ))}
                </div>
                <form onSubmit={sendChatMessage} className="p-3 border-t border-white/10 flex gap-2">
                  <input
                    value={chatInput}
                    onChange={e => setChatInput(e.target.value)}
                    placeholder="Type a message..."
                    className="flex-1 px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-sm outline-none focus:border-indigo-500 transition-all"
                  />
                  <button type="submit" className="p-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl transition-colors">
                    <FiMessageSquare size={16} />
                  </button>
                </form>
              </div>
            )}

            {isParticipantsOpen && (
              <div className="p-4 space-y-3">
                {[{ name: coach.name, role: 'Coach', color: coach.color, image: coach.image }, { name: 'You', role: 'Student', color: 'from-indigo-500 to-purple-600', image: 'Y' }].map((p, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-white/5">
                    <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${p.color} flex items-center justify-center text-white text-sm font-bold`}>
                      {p.image}
                    </div>
                    <div>
                      <p className="text-white text-sm font-medium">{p.name}</p>
                      <p className="text-gray-400 text-xs">{p.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* ── Control Bar ── */}
      <div className="flex items-center justify-center gap-3 md:gap-4 py-4 px-6 border-t border-white/10 flex-shrink-0 flex-wrap">

        <button
          onClick={toggleMic}
          title={isMuted ? 'Unmute' : 'Mute'}
          className={`flex flex-col items-center gap-1 p-3 rounded-2xl transition-all ${isMuted ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30' : 'bg-white/10 text-white hover:bg-white/20'}`}
        >
          {isMuted ? <FiMicOff size={20} /> : <FiMic size={20} />}
          <span className="text-xs">{isMuted ? 'Unmute' : 'Mute'}</span>
        </button>

        <button
          onClick={toggleVideo}
          title={isVideoOff ? 'Start Video' : 'Stop Video'}
          className={`flex flex-col items-center gap-1 p-3 rounded-2xl transition-all ${isVideoOff ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30' : 'bg-white/10 text-white hover:bg-white/20'}`}
        >
          {isVideoOff ? <FiVideoOff size={20} /> : <FiVideo size={20} />}
          <span className="text-xs">{isVideoOff ? 'Start Video' : 'Stop Video'}</span>
        </button>

        <button
          onClick={toggleScreenShare}
          title="Share Screen"
          className={`flex flex-col items-center gap-1 p-3 rounded-2xl transition-all ${isScreenSharing ? 'bg-green-500/20 text-green-400 hover:bg-green-500/30' : 'bg-white/10 text-white hover:bg-white/20'}`}
        >
          <FiMonitor size={20} />
          <span className="text-xs">{isScreenSharing ? 'Stop Share' : 'Share Screen'}</span>
        </button>

        <button
          onClick={() => { setIsChatOpen(true); setIsParticipantsOpen(false); }}
          className={`flex flex-col items-center gap-1 p-3 rounded-2xl transition-all ${isChatOpen ? 'bg-indigo-500/30 text-indigo-400' : 'bg-white/10 text-white hover:bg-white/20'}`}
        >
          <FiMessageSquare size={20} />
          <span className="text-xs">Chat</span>
        </button>

        <button
          onClick={() => { setIsParticipantsOpen(true); setIsChatOpen(false); }}
          className={`flex flex-col items-center gap-1 p-3 rounded-2xl transition-all ${isParticipantsOpen ? 'bg-indigo-500/30 text-indigo-400' : 'bg-white/10 text-white hover:bg-white/20'}`}
        >
          <FiUsers size={20} />
          <span className="text-xs">People</span>
        </button>

        <div className="w-px h-10 bg-white/10 mx-1" />

        <button
          onClick={handleLeave}
          className="flex flex-col items-center gap-1 px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-2xl transition-all font-medium shadow-lg shadow-red-900/30"
        >
          <FiPhoneOff size={20} />
          <span className="text-xs">Leave</span>
        </button>

      </div>
    </div>
  );
}
