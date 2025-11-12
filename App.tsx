
import React, { useState, useEffect } from 'react';
import { supabase } from './supabaseClient';
import type { Session } from '@supabase/supabase-js';
import AuthPage from './pages/AuthPage';
import AuthenticatedApp from './AuthenticatedApp';

const App: React.FC = () => {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setSession(session);
      setLoading(false);
    };
    getSession();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  if (loading) {
    return (
        <div className="flex min-h-screen w-full flex-col items-center justify-center bg-background-light dark:bg-background-dark">
            <p className="text-text-light dark:text-text-dark">Loading...</p>
        </div>
    );
  }

  return (
    <>
      {!session ? <AuthPage /> : <AuthenticatedApp />}
    </>
  );
};

export default App;
