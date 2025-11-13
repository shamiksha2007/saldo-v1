
import React, { useState, useEffect } from 'react';
import { Page, Profile, Transaction, Goal, Reminder } from './types';
import DashboardPage from './pages/DashboardPage';
import EmploymentStep from './pages/EmploymentStep';
import ProfilePage from './pages/ProfilePage';
import BudgetSetupPage from './pages/BudgetSetupPage';
import GoalsPage from './pages/GoalsPage';
import WalletPage from './pages/WalletPage';
import CalendarPage from './pages/CalendarPage';
import { supabase } from './supabaseClient';
import type { User } from '@supabase/supabase-js';

const AuthenticatedApp: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.Dashboard);
  const [isDarkMode, setIsDarkMode] = useState(false);
  
  const [profile, setProfile] = useState<Profile | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [goals, setGoals] = useState<Goal[]>([]);
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const fetchData = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (session?.user) {
      setUser(session.user);
      const { data: profileData, error: profileError } = await supabase.from('profiles').select('*').eq('id', session.user.id).single();
      if (profileData) setProfile(profileData);

      const { data: transactionsData } = await supabase.from('transactions').select('*').eq('user_id', session.user.id).order('date', { ascending: false });
      setTransactions(transactionsData || []);

      const { data: goalsData } = await supabase.from('goals').select('*').eq('user_id', session.user.id).order('created_at', { ascending: false });
      setGoals(goalsData || []);

      const { data: remindersData } = await supabase.from('reminders').select('*').eq('user_id', session.user.id).order('due_date', { ascending: true });
      setReminders(remindersData || []);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const navigateTo = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };
  
  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
  };
  
  const handleAddTransaction = async (transaction: Omit<Transaction, 'id' | 'created_at' | 'user_id'>) => {
      if(!user) return;
      const { data, error } = await supabase
        .from('transactions')
        .insert([{ ...transaction, user_id: user.id }])
        .select()
        .single();
      
      if (error) {
          console.error("Error adding transaction:", error.message);
          alert(`Failed to add transaction: ${error.message}`);
      } else if (data) {
          setTransactions(prev => [data, ...prev].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
      }
  };

  const handleDeleteTransaction = async (id: string) => {
    const { error } = await supabase.from('transactions').delete().eq('id', id);
    if (error) {
      console.error("Error deleting transaction:", error.message);
      alert(`Failed to delete transaction: ${error.message}`);
    } else {
      setTransactions(prev => prev.filter(tx => tx.id !== id));
    }
  };
  
  const handleAddGoal = async (goal: Omit<Goal, 'id' | 'created_at' | 'user_id' | 'current_amount'>) => {
      if(!user) return;
      const { data, error } = await supabase
        .from('goals')
        .insert([{ ...goal, user_id: user.id, current_amount: 0 }])
        .select()
        .single();
      
      if (error) {
          console.error("Error adding goal:", error.message);
          alert(`Failed to add goal: ${error.message}`);
      } else if (data) {
          setGoals(prev => [data, ...prev]);
      }
  };

  const handleContributeToGoal = async (goalId: string, amount: number) => {
    if (!user) return;
    
    const goal = goals.find(g => g.id === goalId);
    if (!goal) {
      console.error("Goal not found");
      alert("Could not find the goal to contribute to.");
      return;
    }

    const newCurrentAmount = goal.current_amount + amount;

    const { data: updatedGoal, error: goalError } = await supabase
      .from('goals')
      .update({ current_amount: newCurrentAmount })
      .eq('id', goalId)
      .select()
      .single();

    if (goalError) {
      console.error("Error updating goal:", goalError.message);
      alert(`Failed to update goal: ${goalError.message}`);
      return;
    }
    
    if (updatedGoal) {
        setGoals(prevGoals => prevGoals.map(g => g.id === goalId ? updatedGoal : g));
    }

    await handleAddTransaction({
        amount,
        category: 'Goal Contribution',
        date: new Date().toISOString().split('T')[0],
        description: `Contribution to "${goal.title}"`,
        type: 'investment'
    });
  };

  const handleDeleteGoal = async (id: string) => {
      const { error } = await supabase.from('goals').delete().eq('id', id);
      if (error) {
          console.error("Error deleting goal:", error.message);
          alert(`Failed to delete goal: ${error.message}`);
      } else {
          setGoals(prev => prev.filter(g => g.id !== id));
      }
  };

  const handleUpdateProfile = async (updatedProfile: Omit<Profile, 'id'>) => {
      if (!user) return;
      const { data, error } = await supabase
        .from('profiles')
        .update({ ...updatedProfile, id: user.id })
        .eq('id', user.id)
        .select()
        .single();
      
      if(error) {
        console.error("Error updating profile:", error.message);
        alert(`Failed to update profile: ${error.message}`);
      } else if (data) {
        setProfile(data);
      }
  };
  
  const handleAddReminder = async (reminder: Omit<Reminder, 'id' | 'created_at' | 'user_id'>) => {
    if (!user) return;
    const { data, error } = await supabase
      .from('reminders')
      .insert([{ ...reminder, user_id: user.id }])
      .select()
      .single();

    if (error) {
      console.error("Error adding reminder:", error.message);
      alert(`Failed to add reminder: ${error.message}`);
    } else if (data) {
      setReminders(prev => [...prev, data].sort((a, b) => new Date(a.due_date).getTime() - new Date(b.due_date).getTime()));
    }
  };

  const handleUpdateReminder = async (id: string, updates: Partial<Omit<Reminder, 'id' | 'created_at' | 'user_id'>>) => {
    if (!user) return;
    const { data, error } = await supabase
      .from('reminders')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error("Error updating reminder:", error.message);
      alert(`Failed to update reminder: ${error.message}`);
    } else if (data) {
      setReminders(prev => prev.map(r => r.id === id ? data : r).sort((a, b) => new Date(a.due_date).getTime() - new Date(b.due_date).getTime()));
    }
  };

  const handleDeleteReminder = async (id: string) => {
    const { error } = await supabase.from('reminders').delete().eq('id', id);
    if (error) {
      console.error("Error deleting reminder:", error.message);
      alert(`Failed to delete reminder: ${error.message}`);
    } else {
      setReminders(prev => prev.filter(r => r.id !== id));
    }
  };


  if (loading) {
    return (
        <div className="flex min-h-screen w-full flex-col items-center justify-center bg-background-light dark:bg-background-dark">
            <p className="text-text-light dark:text-text-dark">Loading your financial dashboard...</p>
        </div>
    );
  }


  const renderPage = () => {
    switch (currentPage) {
      case Page.Dashboard:
        return <DashboardPage navigateTo={navigateTo} toggleDarkMode={toggleDarkMode} transactions={transactions} goals={goals} reminders={reminders} addReminder={handleAddReminder} updateReminder={handleUpdateReminder} deleteReminder={handleDeleteReminder} />;
      case Page.OnboardingEmployment:
        return <EmploymentStep navigateTo={navigateTo} />;
      case Page.Profile:
        return <ProfilePage navigateTo={navigateTo} toggleDarkMode={toggleDarkMode} handleSignOut={handleSignOut} profile={profile} goals={goals} onUpdateProfile={handleUpdateProfile} onAddGoal={handleAddGoal} onDeleteGoal={handleDeleteGoal} />;
      case Page.BudgetSetup:
        return <BudgetSetupPage navigateTo={navigateTo} toggleDarkMode={toggleDarkMode} transactions={transactions} addTransaction={handleAddTransaction} onDeleteTransaction={handleDeleteTransaction}/>;
      case Page.Goals:
        return <GoalsPage navigateTo={navigateTo} toggleDarkMode={toggleDarkMode} goals={goals} onAddGoal={handleAddGoal} onDeleteGoal={handleDeleteGoal} onContributeToGoal={handleContributeToGoal}/>;
      case Page.Wallet:
        return <WalletPage navigateTo={navigateTo} toggleDarkMode={toggleDarkMode} transactions={transactions} addTransaction={handleAddTransaction} onDeleteTransaction={handleDeleteTransaction}/>;
      case Page.Calendar:
        return <CalendarPage navigateTo={navigateTo} toggleDarkMode={toggleDarkMode} transactions={transactions} />;
      default:
        return <DashboardPage navigateTo={navigateTo} toggleDarkMode={toggleDarkMode} transactions={transactions} goals={goals} reminders={reminders} addReminder={handleAddReminder} updateReminder={handleUpdateReminder} deleteReminder={handleDeleteReminder} />;
    }
  };

  return <div className="font-display text-text-light dark:text-text-dark">{renderPage()}</div>;
};

export default AuthenticatedApp;
