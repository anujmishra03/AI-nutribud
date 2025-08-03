'use client';

import { useState } from 'react';
import { Player } from '@lottiefiles/react-lottie-player';
import { motion } from 'framer-motion';

interface YogaAsana {
  name: string;
  benefit: string;
  duration: string;
  animation: string; // path to .json in /public/animations/
}

export default function YogaPage() {
  const [goal, setGoal] = useState('');
  const [level, setLevel] = useState('beginner');
  const [asanas, setAsanas] = useState<YogaAsana[]>([]);

  const generateYogaRoutine = async () => {
    // Replace with your AI call logic here
    const generated: YogaAsana[] = [
      {
        name: 'Vajrasana',
        benefit: 'Improves digestion and calms the mind.',
        duration: '2-5 minutes',
        animation: '/animations/yoga1.json',
      },
      {
        name: 'Pawanmuktasana',
        benefit: 'Relieves gas and constipation.',
        duration: '2 minutes each leg',
        animation: '/animations/yoga2.json',
      },
    ];
    setAsanas(generated);
  };

  return (
    <div className="min-h-screen px-4 py-10 bg-gray-900 text-white">
      <div className="max-w-3xl mx-auto text-center space-y-4">
        <h1 className="text-4xl font-bold text-green-400">🧘 AI Yoga Generator</h1>
        <p className="text-gray-300">Get personalized yoga asanas based on your fitness goal.</p>

        <div className="flex flex-col md:flex-row gap-4 justify-center mt-6">
          <select
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            className="bg-gray-800 border border-green-500 rounded px-4 py-2"
          >
            <option value="">Select Goal</option>
            <option value="digestion">Digestion</option>
            <option value="weight_loss">Weight Loss</option>
            <option value="flexibility">Flexibility</option>
            <option value="stress">Stress Relief</option>
          </select>

          <select
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            className="bg-gray-800 border border-green-500 rounded px-4 py-2"
          >
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>

          <button
            onClick={generateYogaRoutine}
            className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded"
          >
            Generate Routine
          </button>
        </div>

        {/* Render Asanas */}
        <div className="grid md:grid-cols-2 gap-6 mt-10">
          {asanas.map((asana, idx) => (
            <motion.div
              key={idx}
              className="bg-gray-800 p-6 rounded-lg shadow-md"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
            >
              <h3 className="text-2xl font-semibold text-green-400">{asana.name}</h3>
              <p className="text-gray-300 mt-2">{asana.benefit}</p>
              <p className="text-sm text-gray-400 mt-1">Hold for: {asana.duration}</p>
              <div className="mt-4">
                <Player
                  autoplay
                  loop
                  src={asana.animation}
                  style={{ height: '250px', width: '100%' }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
