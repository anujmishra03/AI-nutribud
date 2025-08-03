'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { supabase } from '@/lib/supabaseClient';

export default function HomePage() {
  const router = useRouter();

  const [intervalSeconds, setIntervalSeconds] = useState(5);
  const [timeLeft, setTimeLeft] = useState(intervalSeconds);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/'); // ✅ Redirect to homepage after logout
  };

  useEffect(() => {
    Notification.requestPermission();
  }, []);

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isRunning) {
      triggerReminder();
      setTimeLeft(intervalSeconds);
    }

    return () => clearInterval(intervalRef.current!);
  }, [isRunning, timeLeft]);

  const startTimer = () => {
    setTimeLeft(intervalSeconds);
    setIsRunning(true);
  };

  const stopTimer = () => {
    setIsRunning(false);
    clearInterval(intervalRef.current!);
  };

  const triggerReminder = () => {
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('🥗 Time to Eat!', {
        body: `Take your diet now!`,
      });
    } else {
      alert('🥗 Time to Eat! Take your diet now.');
    }

    audioRef.current?.play();
  };

  const formatTime = (sec: number) => {
    const minutes = Math.floor(sec / 60);
    const seconds = sec % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds
      .toString()
      .padStart(2, '0')}`;
  };

  return (
    <div
      className="min-h-screen flex flex-col bg-gradient-to-br from-green-100 via-white to-green-200 bg-cover bg-center"
      style={{
        backgroundImage: 'url(/images/leaves-bg.png)',
      }}
    >
      {/* Navbar */}
      <nav className="bg-green-700/90 text-white px-6 py-3 flex justify-between items-center shadow-lg backdrop-blur-md">
        <div className="text-2xl font-bold tracking-wide">🌿 Nutribud</div>
        <div className="space-x-4">
          <button
            onClick={() => router.push('/profile')}
            className="bg-white/90 text-green-700 px-4 py-1 rounded-full hover:bg-green-100 transition"
          >
            Profile Setup
          </button>
          <button
            onClick={() => router.push('/chat')}
            className="bg-white/90 text-green-700 px-4 py-1 rounded-full hover:bg-green-100 transition"
          >
            AI Chatbot
          </button>
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-1 rounded-full hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex flex-col items-center justify-center flex-1 p-6">
        <h1 className="text-4xl font-bold text-green-800 mb-8 drop-shadow-md">
          Welcome to Nutribud
        </h1>

        {/* Timer Card */}
        <div className="bg-white/60 backdrop-blur-md border border-green-200 shadow-xl p-8 rounded-2xl text-center max-w-md w-full">
          <h2 className="text-2xl font-bold text-green-800 mb-4">Diet Reminder Timer ⏰</h2>

          <select
            className="w-full border p-2 rounded mb-4"
            value={intervalSeconds}
            onChange={(e) => setIntervalSeconds(Number(e.target.value))}
            disabled={isRunning}
          >
            <option value={5}>Every 5 seconds (test)</option>
            <option value={900}>Every 15 minutes</option>
            <option value={1800}>Every 30 minutes</option>
            <option value={3600}>Every 1 hour</option>
            <option value={7200}>Every 2 hours</option>
          </select>

          <p className="text-4xl font-mono text-green-900 mb-4">
            {formatTime(timeLeft)}
          </p>

          <div className="flex justify-center gap-4">
            <button
              onClick={startTimer}
              disabled={isRunning}
              className="bg-green-600 text-white px-6 py-2 rounded-full hover:bg-green-700 transition"
            >
              Start
            </button>
            <button
              onClick={stopTimer}
              disabled={!isRunning}
              className="bg-gray-400 text-white px-6 py-2 rounded-full hover:bg-gray-500 transition"
            >
              Stop
            </button>
          </div>

          <p className="text-sm text-gray-600 mt-3">
            ⏳ You’ll be reminded with sound and a notification.
          </p>
        </div>
      </main>

      <audio ref={audioRef} src="/sound/notification.mp3" preload="auto" />
    </div>
  );
}
