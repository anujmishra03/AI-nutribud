'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { useRouter } from 'next/navigation';

export default function ProfileForm() {
  const [profile, setProfile] = useState({
    name: '',
    email: '',
    age: '',
    gender: '',
    height: '',
    weight: '',
    activity_level: '',
    goal: '',
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [userExists, setUserExists] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const fetchProfile = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return;

      setUserExists(true);

      const { data: existingProfile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();

      if (existingProfile) {
        setProfile({ ...existingProfile, email: user.email || '' });
      } else {
        setProfile((prev) => ({ ...prev, email: user.email || '' }));
      }
    };

    fetchProfile();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      setMessage('User not logged in.');
      setLoading(false);
      return;
    }

    if (parseInt(profile.age) <= 0 || parseInt(profile.age) > 100) {
      setMessage('❌ Please enter a valid age (1–100).');
      setLoading(false);
      return;
    }

    const updates = {
      id: user.id,
      name: profile.name,
      email: user.email,
      age: profile.age,
      gender: profile.gender,
      height: profile.height,
      weight: profile.weight,
      activity_level: profile.activity_level,
      goal: profile.goal,
    };

    const { error } = await supabase.from('profiles').upsert(updates);
    setLoading(false);

    if (error) {
      setMessage('❌ Error saving profile.');
    } else {
      setMessage('✅ Profile saved successfully!');
      setTimeout(() => {
        router.push('/diet-plan');
      }, 1500);
    }
  };

  if (!userExists) {
    return (
      <p className="text-red-500 p-4 text-center">
        ⚠️ Please log in to access your profile.
      </p>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ✅ Navbar */}
      <header className="fixed top-0 left-0 w-full bg-green-600 text-white shadow z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div
            className="text-xl sm:text-2xl font-extrabold cursor-pointer"
            onClick={() => router.push('/')}
          >
            Nutribud
          </div>

          <div className="hidden sm:block text-sm sm:text-base font-medium text-center">
            Eat right. Feel bright. 🌿
          </div>

          <button
            onClick={() => router.push('/home')} // ✅ Fixed line
            className="bg-white text-green-700 px-3 py-2 rounded-md text-sm font-semibold hover:bg-green-100 transition"
          >
            ⬅ Back
          </button>
        </div>
      </header>

      {/* ✅ Profile Form */}
      <main className="pt-28 pb-16 px-4">
        <div className="max-w-2xl mx-auto bg-white shadow-lg rounded-2xl p-8">
          <h2 className="text-3xl font-bold mb-8 text-center text-green-700">
            🧬 Your Health Profile
          </h2>

          {message && (
            <p
              className={`text-center mb-6 text-lg font-semibold ${
                message.startsWith('✅') ? 'text-green-600' : 'text-red-600'
              }`}
            >
              {message}
            </p>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {[ 
              { label: 'Name', name: 'name', placeholder: 'Enter your name' },
              { label: 'Height (cm)', name: 'height', placeholder: 'e.g., 170' },
              { label: 'Weight (kg)', name: 'weight', placeholder: 'e.g., 65' },
              {
                label: 'Activity Level',
                name: 'activity_level',
                placeholder: 'e.g., Light, Moderate, Intense',
              },
              {
                label: 'Health Goal',
                name: 'goal',
                placeholder: 'e.g., Lose Weight, Gain Muscle',
              },
            ].map((field) => (
              <div key={field.name}>
                <label className="block text-sm font-medium mb-1">{field.label}</label>
                <input
                  type="text"
                  name={field.name}
                  value={profile[field.name as keyof typeof profile]}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-green-300"
                  required
                />
              </div>
            ))}

            <div>
              <label className="block text-sm font-medium mb-1">Email (read-only)</label>
              <input
                type="email"
                name="email"
                value={profile.email}
                disabled
                className="w-full border rounded-lg p-2 bg-gray-100 cursor-not-allowed"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Age</label>
              <select
                name="age"
                value={profile.age}
                onChange={handleChange}
                className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-green-300"
                required
              >
                <option value="">Select Age</option>
                {Array.from({ length: 100 }, (_, i) => i + 1).map((age) => (
                  <option key={age} value={age}>
                    {age}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Gender</label>
              <select
                name="gender"
                value={profile.gender}
                onChange={handleChange}
                className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-green-300"
                required
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-xl transition"
            >
              {loading ? 'Saving...' : 'Save Profile'}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
