'use client';

import { useState, useRef, useEffect } from 'react';
import { SendHorizonal, ArrowLeft } from 'lucide-react';
import axios from 'axios';
import { useRouter } from 'next/navigation';

export default function ChatPage() {
  const router = useRouter();
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'Hi! Ask me anything about health & nutrition 🍎' },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  const handleSend = async () => {
    if (!input.trim()) return;

    const updatedMessages = [...messages, { sender: 'user', text: input }];
    setMessages(updatedMessages);
    setInput('');
    setLoading(true);

    try {
      const res = await axios.post('/api/chat', { message: input });
      const reply = res.data.reply;
      setMessages([...updatedMessages, { sender: 'bot', text: reply }]);
    } catch {
      setMessages([...updatedMessages, { sender: 'bot', text: 'Sorry, something went wrong.' }]);
    }

    setLoading(false);
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="flex flex-col h-screen bg-[#f9fafb]">
      {/* Navbar */}
      <header className="sticky top-0 z-10 bg-green-600 text-white flex justify-between items-center px-4 py-3 shadow">
        <button onClick={() => router.back()} className="flex items-center gap-1 hover:underline">
          <ArrowLeft size={18} />
          Back
        </button>
        <h1 className="text-lg font-semibold tracking-wide">Nutribud AI Chat</h1>
        <div className="w-12" /> {/* Spacer */}
      </header>

      {/* Chat Window */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`max-w-sm md:max-w-md px-4 py-3 rounded-2xl shadow-sm text-sm whitespace-pre-wrap ${
              msg.sender === 'bot'
                ? 'bg-white text-gray-800 self-start'
                : 'bg-green-100 text-gray-800 self-end ml-auto'
            }`}
          >
            {msg.text}
          </div>
        ))}

        {loading && (
          <div className="max-w-fit bg-white px-4 py-2 rounded-2xl text-sm shadow-sm animate-pulse text-gray-500">
            Nutribud is thinking...
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Input Field */}
      <div className="px-4 py-3 bg-white border-t shadow-md">
        <div className="flex items-center gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask your nutrition question..."
            className="flex-1 px-4 py-2 text-sm border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-green-500"
            disabled={loading}
          />
          <button
            onClick={handleSend}
            disabled={loading || !input.trim()}
            className="p-2 rounded-full bg-green-600 hover:bg-green-700 text-white transition disabled:opacity-50"
          >
            <SendHorizonal size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
