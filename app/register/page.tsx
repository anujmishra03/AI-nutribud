'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { useRouter } from 'next/navigation';

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true); // Toggle login/signup
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [forgotMode, setForgotMode] = useState(false);
  const router = useRouter();

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    let error = null;

    if (forgotMode) {
      const { error: forgotError } = await supabase.auth.resetPasswordForEmail(email);
      if (forgotError) {
        alert(forgotError.message);
      } else {
        alert('Password reset email sent!');
      }
      setLoading(false);
      return;
    }

    if (isLogin) {
      const { error: loginError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      error = loginError;
    } else {
      const { error: signupError } = await supabase.auth.signUp({
        email,
        password,
      });

      // Optional: auto-login after signup
      if (!signupError) {
        const { error: autoLoginError } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        error = autoLoginError;
      } else {
        error = signupError;
      }
    }

    if (error) {
      alert(error.message);
    } else {
      router.push('/profile');
    }

    setLoading(false);
  };

  return (
    <main className="max-w-md mx-auto mt-20 p-6 border shadow-lg rounded-lg bg-white">
      <h1 className="text-3xl font-bold mb-6 text-center">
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
          className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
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

      <div className="text-center mt-4 space-y-2">
        {!forgotMode && (
          <>
            <p className="text-sm">
              {isLogin ? 'Don’t have an account?' : 'Already have an account?'}{' '}
              <button
                className="text-blue-600 underline"
                onClick={() => setIsLogin(!isLogin)}
              >
                {isLogin ? 'Sign Up' : 'Login'}
              </button>
            </p>

            <button
              className="text-sm text-gray-600 underline"
              onClick={() => setForgotMode(true)}
            >
              Forgot Password?
            </button>
          </>
        )}

        {forgotMode && (
          <button
            className="text-sm text-blue-600 underline"
            onClick={() => setForgotMode(false)}
          >
            Back to {isLogin ? 'Login' : 'Signup'}
          </button>
        )}
      </div>
    </main>
  );
}
