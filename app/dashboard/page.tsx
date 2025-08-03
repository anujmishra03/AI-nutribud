'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { useRouter } from 'next/navigation';

export default function Dashboard() {
  const [user, setUser] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    const fetchUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) router.push('/');
      setUser(user);
    };
    fetchUser();
  }, []);

  return (    
    <div className="max-w-xl mx-auto mt-10 text-center space-y-6">
      <h1 className="text-3xl font-bold text-green-700">Welcome to Nutribud 🍽️</h1>
      <p className="text-gray-600">Your personal nutrition coach powered by AI.</p>
      <div className="space-x-4">
        <button
          onClick={() => router.push('/profile')}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Edit Profile
        </button>
        <button
          onClick={() => router.push('/diet-plan')}
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
        >
          
          Generate Diet Plan
        </button>
      </div>
    </div>
  );
}
