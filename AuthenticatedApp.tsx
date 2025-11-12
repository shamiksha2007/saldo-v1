
import React, { useState, useEffect } from 'react';
import { Page } from './types';
import DashboardPage from './pages/DashboardPage';
import EmploymentStep from './pages/EmploymentStep';
import ProfilePage from './pages/ProfilePage';
import BudgetSetupPage from './pages/BudgetSetupPage';
import GoalsPage from './pages/GoalsPage';
import WalletPage from './pages/WalletPage';
import CalendarPage from './pages/CalendarPage';
import { supabase } from './supabaseClient';

const AuthenticatedApp: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.Dashboard);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const navigateTo = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };
  
  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
  };

  const renderPage = () => {
    switch (currentPage) {
      case Page.Dashboard:
        return <DashboardPage navigateTo={navigateTo} toggleDarkMode={toggleDarkMode} />;
      case Page.OnboardingEmployment:
        return <EmploymentStep navigateTo={navigateTo} />;
      case Page.Profile:
        return <ProfilePage navigateTo={navigateTo} toggleDarkMode={toggleDarkMode} handleSignOut={handleSignOut} />;
      case Page.BudgetSetup:
        return <BudgetSetupPage navigateTo={navigateTo} toggleDarkMode={toggleDarkMode} />;
      case Page.Goals:
        return <GoalsPage navigateTo={navigateTo} toggleDarkMode={toggleDarkMode} />;
      case Page.Wallet:
        return <WalletPage navigateTo={navigateTo} toggleDarkMode={toggleDarkMode} />;
      case Page.Calendar:
        return <CalendarPage navigateTo={navigateTo} toggleDarkMode={toggleDarkMode} />;
      default:
        return <DashboardPage navigateTo={navigateTo} toggleDarkMode={toggleDarkMode} />;
    }
  };

  return <div className="font-display text-text-light dark:text-text-dark">{renderPage()}</div>;
};

export default AuthenticatedApp;
