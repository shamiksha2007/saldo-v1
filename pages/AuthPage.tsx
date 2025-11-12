import React, { useState } from 'react';
import { supabase } from '../supabaseClient';
import Logo from '../components/Logo';
import Icon from '../components/Icon';

const AuthPage: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const handleAuthAction = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMessage(null);
    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      } else {
        const { error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        setMessage('Registration successful! Please check your email to verify your account.');
      }
    } catch (error: any) {
      setError(error.error_description || error.message);
    } finally {
      setLoading(false);
    }
  };
  
  const handleGoogleSignIn = async () => {
      setLoading(true);
      setError(null);
      try {
        const { error } = await supabase.auth.signInWithOAuth({
          provider: 'google',
        });
        if(error) throw error;
      } catch (error: any) {
          setError(error.error_description || error.message);
          setLoading(false);
      }
  }

  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-background-light dark:bg-background-dark p-4">
      <div className="w-full max-w-sm">
        <div className="flex justify-center mb-6">
          <div className="flex items-center gap-4 text-text-light dark:text-text-dark">
            <Logo className="size-10" />
            <h1 className="text-3xl font-bold">Saldo</h1>
          </div>
        </div>
        
        <div className="bg-card-light dark:bg-card-dark/50 p-8 rounded-xl shadow-lg border border-border-light dark:border-border-dark">
          <div className="mb-6">
            <div className="flex border-b border-border-light dark:border-border-dark">
              <button onClick={() => { setIsLogin(true); setError(null); setMessage(null); }} className={`flex-1 py-2 text-sm font-semibold transition-colors ${isLogin ? 'text-primary border-b-2 border-primary' : 'text-gray-500 dark:text-gray-400 hover:text-primary'}`}>Login</button>
              <button onClick={() => { setIsLogin(false); setError(null); setMessage(null); }} className={`flex-1 py-2 text-sm font-semibold transition-colors ${!isLogin ? 'text-primary border-b-2 border-primary' : 'text-gray-500 dark:text-gray-400 hover:text-primary'}`}>Register</button>
            </div>
          </div>
          
          <form onSubmit={handleAuthAction} className="space-y-4">
            <div>
              <label className="text-sm font-medium text-text-light dark:text-text-dark" htmlFor="email">Email Address</label>
              <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required className="form-input mt-1 block w-full rounded-md border-border-light bg-background-light dark:border-border-dark dark:bg-background-dark focus:border-primary focus:ring focus:ring-primary/50 text-text-light dark:text-text-dark"/>
            </div>
            <div>
              <label className="text-sm font-medium text-text-light dark:text-text-dark" htmlFor="password">Password</label>
              <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" required className="form-input mt-1 block w-full rounded-md border-border-light bg-background-light dark:border-border-dark dark:bg-background-dark focus:border-primary focus:ring focus:ring-primary/50 text-text-light dark:text-text-dark"/>
            </div>
            <button type="submit" disabled={loading} className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:opacity-50 transition-colors">
              {loading ? 'Processing...' : (isLogin ? 'Login' : 'Create Account')}
            </button>
          </form>

          {error && <p className="mt-4 text-center text-sm text-red-500 dark:text-red-400">{error}</p>}
          {message && <p className="mt-4 text-center text-sm text-green-600 dark:text-green-400">{message}</p>}

          <div className="my-6 flex items-center">
            <div className="flex-grow border-t border-border-light dark:border-border-dark"></div>
            <span className="mx-4 flex-shrink text-xs uppercase text-gray-500 dark:text-gray-400">Or</span>
            <div className="flex-grow border-t border-border-light dark:border-border-dark"></div>
          </div>

          <button onClick={handleGoogleSignIn} disabled={loading} className="w-full flex items-center justify-center py-3 px-4 border border-border-light dark:border-border-dark rounded-md shadow-sm text-sm font-medium text-text-light dark:text-text-dark bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary/50 transition-colors">
             <svg className="mr-2 -ml-1 h-5 w-5" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512"><path fill="currentColor" d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 126 23.4 172.9 61.9l-76.2 76.2C322.3 121.3 287.4 96 248 96c-88.8 0-160.1 71.1-160.1 160.1s71.3 160.1 160.1 160.1c94.4 0 135.3-65.2 140.8-100.2H248v-85.3h236.1c2.3 12.7 3.9 24.9 3.9 41.4z"></path></svg>
            Sign in with Google
          </button>
        </div>

        <p className="mt-6 text-center text-xs text-gray-500 dark:text-gray-400">
          Balance. Track. Grow.
        </p>
      </div>
    </div>
  );
};

export default AuthPage;