'use client';

import { useState, useEffect, useRef, use } from 'react';
import { useRouter } from 'next/navigation';
import {
  FiMic, FiMicOff, FiVideo, FiVideoOff, FiMonitor,
  FiPhoneOff, FiMessageSquare, FiUsers, FiWifi, FiX, FiSend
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
  const chatEndRef = useRef(null);

  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  // 'none' | 'chat' | 'people'  — on mobile, these open as a full-screen overlay
  const [panel, setPanel] = useState('none');
  const [messages, setMessages] = useState([
    { id: 1, from: 'coach', text: "Hey! Glad you could join. Let's get started.", time: '2:01 PM' },
  ]);
  const [chatInput, setChatInput] = useState('');
  const [sessionTime, setSessionTime] = useState(0);
  const [permissionError, setPermissionError] = useState(false);

  const formatTime = (secs) => {
    const h = Math.floor(secs / 3600).toString().padStart(2, '0');
    const m = Math.floor((secs % 3600) / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${h}:${m}:${s}`;
  };

  useEffect(() => {
    let timerInterval;
    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        localStreamRef.current = stream;
        if (localVideoRef.current) localVideoRef.current.srcObject = stream;
        timerInterval = setInterval(() => setSessionTime(t => t + 1), 1000);
      } catch {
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
      if (localStreamRef.current) localStreamRef.current.getTracks().forEach(t => t.stop());
    };
  }, []);

  // Auto-scroll chat to bottom on new message
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const toggleMic = () => {
    if (!localStreamRef.current) return;
    localStreamRef.current.getAudioTracks().forEach(t => { t.enabled = !t.enabled; });
    setIsMuted(p => !p);
  };

  const toggleVideo = () => {
    if (!localStreamRef.current) return;
    localStreamRef.current.getVideoTracks().forEach(t => { t.enabled = !t.enabled; });
    setIsVideoOff(p => !p);
  };

  const toggleScreenShare = async () => {
    if (isScreenSharing) {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      localStreamRef.current = stream;
      if (localVideoRef.current) localVideoRef.current.srcObject = stream;
      setIsScreenSharing(false);
    } else {
      try {
        const screen = await navigator.mediaDevices.getDisplayMedia({ video: true });
        localStreamRef.current = screen;
        if (localVideoRef.current) localVideoRef.current.srcObject = screen;
        setIsScreenSharing(true);
        screen.getVideoTracks()[0].onended = () => setIsScreenSharing(false);
      } catch { /* user cancelled */ }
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
        if (localStreamRef.current) localStreamRef.current.getTracks().forEach(t => t.stop());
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

  const togglePanel = (name) => setPanel(p => p === name ? 'none' : name);

  const participants = [
    { name: coach.name, role: 'Coach', color: coach.color, image: coach.image },
    { name: 'You', role: 'Student', color: 'from-indigo-500 to-purple-600', image: 'Y' },
  ];

  return (
    <div className="fixed inset-0 bg-[#0A0D14] flex flex-col z-50 overflow-hidden">

      {/* ─── Top Bar ─── */}
      <div className="flex items-center justify-between px-3 sm:px-5 py-2.5 border-b border-white/10 flex-shrink-0">
        <div className="flex items-center gap-2.5">
          <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${coach.color} flex items-center justify-center text-white font-bold text-sm shadow`}>
            {coach.image}
          </div>
          <div className="hidden sm:block">
            <p className="text-white font-semibold text-sm leading-tight">{coach.name}</p>
            <p className="text-gray-400 text-xs leading-tight">{coach.title}</p>
          </div>
          <p className="text-white font-semibold text-sm sm:hidden">{coach.name.split(' ')[0]}</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-green-400 text-xs font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            <span className="hidden xs:inline">Live</span>
            <FiWifi size={13} className="xs:hidden" />
          </div>
          <span className="text-gray-300 text-xs sm:text-sm font-mono bg-white/5 px-2.5 py-1 rounded-lg">
            {formatTime(sessionTime)}
          </span>
        </div>
      </div>

      {/* ─── Body: Video + (optional) Desktop Side Panel ─── */}
      <div className="flex flex-1 overflow-hidden">

        {/* Video Area */}
        <div className="flex-1 relative bg-[#0A0D14] overflow-hidden">

          {/* Coach placeholder */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className={`w-full h-full bg-gradient-to-br ${coach.color} opacity-10 absolute inset-0`} />
            <div className="relative z-10 flex flex-col items-center justify-center gap-3 text-center px-4">
              <div className={`w-20 h-20 sm:w-28 sm:h-28 md:w-36 md:h-36 rounded-3xl bg-gradient-to-br ${coach.color} flex items-center justify-center text-white font-bold text-4xl sm:text-5xl md:text-6xl shadow-2xl`}>
                {coach.image}
              </div>
              <div>
                <p className="text-white text-base sm:text-xl font-bold">{coach.name}</p>
                <p className="text-gray-400 text-xs sm:text-sm mt-1">Coach camera connecting...</p>
              </div>
              <div className="flex gap-2">
                {[0, 150, 300].map(delay => (
                  <span key={delay} className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: `${delay}ms` }} />
                ))}
              </div>
            </div>
          </div>

          {/* PiP — your local camera */}
          <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 w-28 h-20 sm:w-44 sm:h-32 md:w-52 md:h-36 rounded-xl sm:rounded-2xl overflow-hidden border border-white/20 sm:border-2 shadow-2xl bg-gray-900 z-20">
            <video
              ref={localVideoRef}
              autoPlay muted playsInline
              className={`w-full h-full object-cover scale-x-[-1] transition-opacity duration-300 ${isVideoOff ? 'opacity-0' : 'opacity-100'}`}
            />
            {(isVideoOff || permissionError) && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-800 text-gray-400 gap-1">
                <FiVideoOff size={18} />
                <p className="text-xs">{permissionError ? 'No Access' : 'Camera Off'}</p>
              </div>
            )}
            <div className="absolute bottom-1 left-1.5 text-xs text-white bg-black/50 px-1.5 py-0.5 rounded">You</div>
          </div>

          {/* Participant count badge */}
          <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-black/40 backdrop-blur-sm text-white text-xs px-2.5 py-1.5 rounded-full z-10">
            <FiUsers size={12} />
            <span>2</span>
          </div>
        </div>

        {/* Desktop side panel (≥md) */}
        {panel !== 'none' && (
          <div className="hidden md:flex w-72 lg:w-80 flex-shrink-0 border-l border-white/10 bg-[#10141F] flex-col">
            {/* Tabs */}
            <div className="flex p-3 gap-2 border-b border-white/10 flex-shrink-0">
              {['chat', 'people'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setPanel(tab)}
                  className={`flex-1 py-1.5 text-sm font-medium rounded-lg capitalize transition-all ${panel === tab ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
                >
                  {tab === 'chat' ? 'Chat' : 'People'}
                </button>
              ))}
              <button onClick={() => setPanel('none')} className="p-1.5 text-gray-400 hover:text-white">
                <FiX size={16} />
              </button>
            </div>

            {panel === 'chat' && (
              <div className="flex flex-col flex-1 overflow-hidden">
                <div className="flex-1 overflow-y-auto p-3 space-y-3">
                  {messages.map(msg => (
                    <div key={msg.id} className={`flex flex-col ${msg.from === 'me' ? 'items-end' : 'items-start'}`}>
                      <div className={`max-w-[85%] px-3 py-2 rounded-2xl text-sm ${msg.from === 'me' ? 'bg-indigo-600 text-white rounded-br-sm' : 'bg-white/10 text-white rounded-bl-sm'}`}>
                        {msg.text}
                      </div>
                      <span className="text-xs text-gray-500 mt-0.5">{msg.time}</span>
                    </div>
                  ))}
                  <div ref={chatEndRef} />
                </div>
                <form onSubmit={sendChatMessage} className="p-3 border-t border-white/10 flex gap-2">
                  <input
                    value={chatInput}
                    onChange={e => setChatInput(e.target.value)}
                    placeholder="Type a message..."
                    className="flex-1 px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-sm outline-none focus:border-indigo-500 transition-all"
                  />
                  <button type="submit" className="p-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl transition-colors flex-shrink-0">
                    <FiSend size={15} />
                  </button>
                </form>
              </div>
            )}

            {panel === 'people' && (
              <div className="p-4 space-y-3">
                {participants.map((p, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-white/5">
                    <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${p.color} flex items-center justify-center text-white text-sm font-bold`}>{p.image}</div>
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

      {/* ─── Mobile Panel Overlay (<md) ─── */}
      {panel !== 'none' && (
        <div className="md:hidden absolute inset-0 z-40 bg-black/60 flex flex-col justify-end" onClick={() => setPanel('none')}>
          <div
            className="bg-[#10141F] rounded-t-3xl flex flex-col"
            style={{ maxHeight: '75vh' }}
            onClick={e => e.stopPropagation()}
          >
            {/* Drag handle */}
            <div className="flex justify-center pt-3 pb-1">
              <div className="w-10 h-1 rounded-full bg-white/20" />
            </div>
            {/* Tabs */}
            <div className="flex px-4 pt-1 pb-3 gap-2 border-b border-white/10">
              {['chat', 'people'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setPanel(tab)}
                  className={`flex-1 py-2 text-sm font-medium rounded-xl capitalize transition-all ${panel === tab ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:bg-white/5'}`}
                >
                  {tab === 'chat' ? 'Chat' : 'People'}
                </button>
              ))}
              <button onClick={() => setPanel('none')} className="px-3 py-2 text-gray-400 hover:text-white">
                <FiX size={18} />
              </button>
            </div>

            {panel === 'chat' && (
              <div className="flex flex-col overflow-hidden" style={{ maxHeight: '55vh' }}>
                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                  {messages.map(msg => (
                    <div key={msg.id} className={`flex flex-col ${msg.from === 'me' ? 'items-end' : 'items-start'}`}>
                      <div className={`max-w-[85%] px-3 py-2.5 rounded-2xl text-sm ${msg.from === 'me' ? 'bg-indigo-600 text-white rounded-br-sm' : 'bg-white/10 text-white rounded-bl-sm'}`}>
                        {msg.text}
                      </div>
                      <span className="text-xs text-gray-500 mt-0.5">{msg.time}</span>
                    </div>
                  ))}
                  <div ref={chatEndRef} />
                </div>
                <form onSubmit={sendChatMessage} className="p-4 border-t border-white/10 flex gap-2">
                  <input
                    value={chatInput}
                    onChange={e => setChatInput(e.target.value)}
                    placeholder="Type a message..."
                    className="flex-1 px-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-white text-sm outline-none focus:border-indigo-500 transition-all"
                  />
                  <button type="submit" className="p-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl transition-colors flex-shrink-0">
                    <FiSend size={16} />
                  </button>
                </form>
              </div>
            )}

            {panel === 'people' && (
              <div className="p-4 space-y-3 overflow-y-auto">
                {participants.map((p, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-white/5">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${p.color} flex items-center justify-center text-white font-bold`}>{p.image}</div>
                    <div>
                      <p className="text-white text-sm font-medium">{p.name}</p>
                      <p className="text-gray-400 text-xs">{p.role}</p>
                    </div>
                  </div>
                ))}
                <div className="h-4" />
              </div>
            )}
          </div>
        </div>
      )}

      {/* ─── Control Bar ─── */}
      <div className="flex items-center justify-center gap-2 sm:gap-3 py-3 sm:py-4 px-4 border-t border-white/10 flex-shrink-0">

        <CtrlBtn
          onClick={toggleMic}
          active={isMuted}
          icon={isMuted ? <FiMicOff size={18} /> : <FiMic size={18} />}
          label={isMuted ? 'Unmute' : 'Mute'}
          activeClass="bg-red-500/20 text-red-400 hover:bg-red-500/30"
        />

        <CtrlBtn
          onClick={toggleVideo}
          active={isVideoOff}
          icon={isVideoOff ? <FiVideoOff size={18} /> : <FiVideo size={18} />}
          label={isVideoOff ? 'Camera On' : 'Camera Off'}
          activeClass="bg-red-500/20 text-red-400 hover:bg-red-500/30"
        />

        <CtrlBtn
          onClick={toggleScreenShare}
          active={isScreenSharing}
          icon={<FiMonitor size={18} />}
          label={isScreenSharing ? 'Stop' : 'Share'}
          activeClass="bg-green-500/20 text-green-400 hover:bg-green-500/30"
          className="hidden sm:flex"
        />

        <CtrlBtn
          onClick={() => togglePanel('chat')}
          active={panel === 'chat'}
          icon={<FiMessageSquare size={18} />}
          label="Chat"
          activeClass="bg-indigo-500/30 text-indigo-400"
        />

        <CtrlBtn
          onClick={() => togglePanel('people')}
          active={panel === 'people'}
          icon={<FiUsers size={18} />}
          label="People"
          activeClass="bg-indigo-500/30 text-indigo-400"
        />

        <div className="w-px h-8 bg-white/10 mx-0.5 sm:mx-1" />

        <button
          onClick={handleLeave}
          className="flex flex-col items-center gap-1 px-4 sm:px-6 py-2.5 sm:py-3 bg-red-600 hover:bg-red-700 active:bg-red-800 text-white rounded-2xl transition-all font-medium shadow-lg shadow-red-900/30"
        >
          <FiPhoneOff size={18} />
          <span className="text-xs hidden sm:inline">Leave</span>
        </button>

      </div>
    </div>
  );
}

// Small reusable control button component
function CtrlBtn({ onClick, active, icon, label, activeClass = '', className = '' }) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center gap-1 p-2.5 sm:p-3 rounded-2xl transition-all flex-shrink-0 ${active ? activeClass : 'bg-white/10 text-white hover:bg-white/20'} ${className}`}
    >
      {icon}
      <span className="text-xs hidden sm:inline leading-none">{label}</span>
    </button>
  );
}
