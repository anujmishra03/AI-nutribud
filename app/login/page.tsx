'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { useRouter } from 'next/navigation';
import { Player } from '@lottiefiles/react-lottie-player';

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [forgotMode, setForgotMode] = useState(false);
  const router = useRouter();

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (forgotMode) {
        const { error } = await supabase.auth.resetPasswordForEmail(email);
        alert(error ? error.message : 'Password reset email sent!');
        setLoading(false);
        return;
      }

      let authError = null;

      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        authError = error;
      } else {
        const { error: signupError } = await supabase.auth.signUp({ email, password });
        if (!signupError) {
          const { error: loginError } = await supabase.auth.signInWithPassword({ email, password });
          authError = loginError;
        } else {
          authError = signupError;
        }
      }

      if (authError) {
        alert(authError.message);
      } else {
        router.push('/home'); // 👈 after login go to /home
      }
    } catch (err) {
      alert('Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="bg-white shadow-2xl rounded-xl overflow-hidden flex flex-col md:flex-row w-full max-w-5xl">
        {/* Left Illustration */}
        <div className="w-full md:w-1/2 bg-green-100 flex flex-col items-center justify-center p-6">
          <Player
            autoplay
            loop
            src="https://lottie.host/7c207071-7ad7-45f6-8bc5-fbbccbe27830/Ii9kxjOm9e.json"
            className="w-64 h-64"
          />
          <h2 className="text-xl font-semibold text-green-800 mt-4 text-center">
            Fuel your body, feed your goals. <br /> Login for a healthier tomorrow.
          </h2>
        </div>

        {/* Right Form */}
        <div className="w-full md:w-1/2 p-8">
          <h1 className="text-3xl font-bold mb-6 text-center text-green-600">
            {forgotMode ? 'Reset Password' : isLogin ? 'Login to Nutribud' : 'Sign Up for Nutribud'}
          </h1>

          <form onSubmit={handleAuth} className="space-y-4">
            <input
              type="email"
              placeholder="Email"
              className="w-full border border-gray-300 p-2 rounded"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            {!forgotMode && (
              <input
                type="password"
                placeholder="Password"
                className="w-full border border-gray-300 p-2 rounded"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition"
            >
              {loading
                ? forgotMode
                  ? 'Sending...'
                  : isLogin
                  ? 'Logging in...'
                  : 'Signing up...'
                : forgotMode
                ? 'Send Reset Email'
                : isLogin
                ? 'Login'
                : 'Sign Up'}
            </button>
          </form>

          <div className="text-center mt-4 space-y-2 text-sm text-gray-600">
            {!forgotMode ? (
              <>
                <p>
                  {isLogin ? 'Don’t have an account?' : 'Already have an account?'}{' '}
                  <button className="text-blue-600 underline" onClick={() => setIsLogin(!isLogin)}>
                    {isLogin ? 'Sign Up' : 'Login'}
                  </button>
                </p>
                <button className="underline" onClick={() => setForgotMode(true)}>
                  Forgot Password?
                </button>
              </>
            ) : (
              <button
                className="text-blue-600 underline"
                onClick={() => setForgotMode(false)}
              >
                Back to {isLogin ? 'Login' : 'Signup'}
              </button>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
