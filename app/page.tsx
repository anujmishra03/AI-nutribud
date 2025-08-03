'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { useRef } from 'react';
import { FaAppleAlt, FaHeartbeat, FaSeedling, FaUtensils } from 'react-icons/fa';

export default function Home() {
  const aboutRef = useRef<HTMLElement>(null);

  const handleScrollToAbout = () => {
    aboutRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className="bg-gray-900 text-white flex flex-col">
      {/* Navbar */}
      <nav className="w-full flex flex-col md:flex-row justify-between items-center px-6 py-4 bg-black shadow-md space-y-2 md:space-y-0">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="text-2xl font-bold text-green-400"
        >
          🥦 Nutribud
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-sm md:text-base text-center text-gray-300"
        >
          “Eat right. Feel bright. 🌿”
        </motion.div>

        <div className="flex space-x-4">
          <Link href="/login">
            <motion.button
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition"
            >
              Login
            </motion.button>
          </Link>
          <Link href="/signup">
            <motion.button
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="border border-green-400 text-green-400 hover:bg-green-700 hover:text-white px-4 py-2 rounded-lg transition"
            >
              Register
            </motion.button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="min-h-screen flex flex-col items-center justify-center text-center px-4 relative overflow-hidden">
        <motion.div
          className="absolute top-10 right-10 text-5xl animate-bounce text-green-500"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
        >
          🍎
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-4xl md:text-5xl font-extrabold text-green-400 mb-4">
            Welcome to Nutribud
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-xl">
            Your AI-powered nutrition buddy. Generate personalized Indian diet plans in seconds.
          </p>
        </motion.div>

        <p className="mt-6 text-sm text-gray-400 animate-pulse">Scroll to learn more</p>
        <motion.button
          onClick={handleScrollToAbout}
          className="mt-4 text-4xl text-green-500 animate-bounce cursor-pointer bg-transparent border-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          ⬇️
        </motion.button>
      </div>
{/* Features Section */}
<section className="bg-gray-900 text-gray-100 py-16 px-6">
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
    viewport={{ once: true }}
    className="max-w-6xl mx-auto text-center mb-12"
  >
    <h2 className="text-3xl font-bold text-green-400">🌟 What Nutribud Offers</h2>
    <p className="mt-2 text-gray-400">Your health journey made simple, smart, and Indian.</p>
  </motion.div>

  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
    {[
      {
        title: 'Personalized Diets',
        icon: <FaUtensils size={36} className="text-green-400 mb-3" />,
        desc: 'Get meal plans based on your body type, preferences, and health goals.',
      },
      {
        title: 'AI Recommendations',
        icon: <FaSeedling size={36} className="text-green-400 mb-3" />,
        desc: 'Harness smart algorithms to receive food suggestions made just for you.',
      },
      {
        title: 'Health Tracking',
        icon: <FaHeartbeat size={36} className="text-green-400 mb-3" />,
        desc: 'Track your calorie intake and nutrients easily with upcoming integrations.',
      },
      {
        title: 'Indian Focused',
        icon: <FaAppleAlt size={36} className="text-green-400 mb-3" />,
        desc: 'Crafted specially for Indian households with regional food options.',
      },
    ].map((feature, idx) => (
      <motion.div
        key={idx}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        whileHover={{ scale: 1.05, rotate: 0.5 }}
        transition={{ duration: 0.5, delay: idx * 0.2 }}
        viewport={{ once: true }}
        className="bg-gray-800 p-6 rounded-2xl shadow-md hover:shadow-green-500/30 transition-all transform"
      >
        <div className="flex flex-col items-center">
          {feature.icon}
          <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
          <p className="text-gray-400 text-center">{feature.desc}</p>
        </div>
      </motion.div>
    ))}
  </div>
</section>

      {/* About Section */}
      <section
        ref={aboutRef}
        className="min-h-screen bg-gray-800 text-gray-200 py-12 px-6 flex flex-col justify-center items-center text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold mb-4 text-green-400">💡 Why I Built Nutribud</h2>
          <p className="max-w-3xl text-lg">
            As someone who became more conscious about my health and nutrition, I often found it
            hard to get personalized diet plans that truly matched my Indian lifestyle. So I decided
            to build <strong>Nutribud</strong> — a tool powered by AI that helps you eat smarter,
            stay healthy, and glow naturally. 🍽️
          </p>
          <p className="mt-4 text-md text-gray-400">
            Built with 💚2004Anuj 
          </p>
        </motion.div>

        <motion.p
          className="mt-10 text-sm text-gray-500 italic"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          @ANUJMISHRA
        </motion.p>
      </section>
    </main>
  );
}
