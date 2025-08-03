'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabaseClient';
import Groq from 'groq-sdk';
import { jsPDF } from 'jspdf';

const groq = new Groq({
  apiKey: process.env.NEXT_PUBLIC_GROQ_API_KEY!,
  dangerouslyAllowBrowser: true,
});

type HistoryItem = {
  id: string;
  plan: string;
  created_at: string;
  name?: string;
  email?: string;
};

export default function DietPlanPage() {
  const router = useRouter();
  const [dietPlan, setDietPlan] = useState('');
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchHistory = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { data } = await supabase
      .from('diet_plans')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (data) setHistory(data);
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const generatePlan = async () => {
    setLoading(true);
    setError('');
    setDietPlan('');

    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      setError('❌ Please log in.');
      setLoading(false);
      return;
    }

    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('name, age, gender, height, weight, activity_level, goal')
      .eq('id', user.id)
      .single();

    if (profileError || !profile) {
      setError('❌ Could not fetch profile.');
      setLoading(false);
      return;
    }

    const prompt = `
You are a nutrition expert. Create a realistic, vegetarian Indian diet plan based on:
- Name: ${profile.name}
- Age: ${profile.age}
- Gender: ${profile.gender}
- Height: ${profile.height} cm
- Weight: ${profile.weight} kg
- Activity Level: ${profile.activity_level}
- Health Goal: ${profile.goal}

Include meals for: 
1. Breakfast 
2. Lunch 
3. Snack 
4. Dinner 
Also include total daily calories & 2 tips.
`;

    try {
      const chat = await groq.chat.completions.create({
        messages: [{ role: 'user', content: prompt }],
        model: 'llama3-70b-8192',
      });

      const responseText = chat.choices[0]?.message?.content || '';
      setDietPlan(responseText);

      await supabase.from('diet_plans').insert([
        {
          user_id: user.id,
          name: profile.name,
          email: user.email,
          plan: responseText,
        },
      ]);

      fetchHistory(); // Refresh history
    } catch (err) {
      console.error(err);
      setError('❌ Failed to contact Groq.');
    }

    setLoading(false);
  };

  const downloadPDF = (content: string, name = 'nutribud_diet_plan') => {
    const doc = new jsPDF();
    const lines = content.split('\n');

    doc.setFontSize(14);
    doc.text('Your AI-Powered Diet Plan', 15, 20);

    doc.setFontSize(11);
    let y = 30;

    lines.forEach((line) => {
      if (y > 270) {
        doc.addPage();
        y = 20;
      }
      doc.text(line, 15, y);
      y += 7;
    });

    doc.save(`${name}.pdf`);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-green-600 text-white px-4 py-3 flex justify-between items-center shadow-md">
        <div className="text-2xl font-bold">Nutribud</div>
        <div className="space-x-4">
          <button
            onClick={() => router.push('/profile')}
            className="bg-white text-green-600 px-4 py-1 rounded hover:bg-green-100 transition"
          >
            ← Back to Profile
          </button>
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto mt-12 p-4">
        <h1 className="text-3xl font-bold text-center text-green-700 mb-6">
          🥗 AI Personalized Diet Plan
        </h1>

        <div className="text-center mb-6 space-x-4">
          <button
            onClick={generatePlan}
            disabled={loading}
            className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 disabled:opacity-50"
          >
            {loading ? 'Generating...' : 'Generate Plan'}
          </button>

          {dietPlan && (
            <button
              onClick={() => downloadPDF(dietPlan)}
              className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
            >
              📥 Export to PDF
            </button>
          )}
        </div>

        {error && <p className="text-red-600 text-center">{error}</p>}

        {dietPlan && (
          <div className="bg-gray-100 p-4 rounded whitespace-pre-wrap font-mono text-sm mb-8">
            {dietPlan}
          </div>
        )}

        {history.length > 0 && (
          <div className="mt-10">
            <h2 className="text-2xl font-semibold text-green-700 mb-4">
              ⏳ Saved Diet Plan History
            </h2>
            <ul className="space-y-4">
              {history.map((item) => (
                <li key={item.id} className="bg-white p-4 rounded shadow">
                  <div className="text-sm text-gray-600 mb-1">
                    <strong>Name:</strong> {item.name || 'N/A'} |{' '}
                    <strong>Email:</strong> {item.email || 'N/A'}
                  </div>
                  <div className="text-xs text-gray-400 mb-2">
                    {new Date(item.created_at).toLocaleString()}
                  </div>
                  <pre className="whitespace-pre-wrap text-sm font-mono text-gray-800">
                    {item.plan.slice(0, 300)}...
                  </pre>
                  <button
                    onClick={() => downloadPDF(item.plan, `diet_${item.id}`)}
                    className="mt-2 bg-blue-500 text-white px-4 py-1 rounded hover:bg-blue-600 text-sm"
                  >
                    Download PDF
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
