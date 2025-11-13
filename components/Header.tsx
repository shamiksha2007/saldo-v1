
import React from 'react';
import { Page, NavigationFunction, Profile } from '../types';
import Logo from './Logo';
import Icon from './Icon';

interface NavLink {
  page: Page;
  label: string;
}

interface HeaderProps {
  navigateTo: NavigationFunction;
  toggleDarkMode: () => void;
  activePage: Page;
  profile?: Profile | null;
}

const navLinks: NavLink[] = [
  { page: Page.Dashboard, label: 'Dashboard' },
  { page: Page.Wallet, label: 'Wallet' },
  { page: Page.Calendar, label: 'Calendar' },
  { page: Page.Goals, label: 'Goals' },
  { page: Page.BudgetSetup, label: 'Budget' },
  { page: Page.Profile, label: 'Profile' },
];

const Header: React.FC<HeaderProps> = ({ navigateTo, toggleDarkMode, activePage, profile }) => {
  const avatarUrl = profile?.avatar_url || `https://i.pravatar.cc/150?u=${profile?.id}`;
  
  return (
    <header className="sticky top-0 z-10 w-full border-b border-solid border-border-light bg-background-light/80 backdrop-blur-sm dark:bg-background-dark/80 dark:border-border-dark">
      <div className="container mx-auto flex items-center justify-between whitespace-nowrap px-4 py-3">
        <button onClick={() => navigateTo(Page.Dashboard)} className="flex items-center gap-4 text-slate-800 dark:text-white">
          <Logo className="size-8" />
          <h2 className="text-lg font-bold">Saldo</h2>
        </button>
        <nav className="hidden items-center gap-9 sm:flex">
          {navLinks.map((link) => (
            <button
              key={link.page}
              onClick={() => navigateTo(link.page)}
              className={`text-sm font-medium hover:text-primary dark:hover:text-primary ${
                activePage === link.page
                  ? 'text-primary dark:text-primary font-bold'
                  : 'text-text-dark-grey dark:text-gray-300'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>
        <div className="flex flex-1 justify-end gap-4">
          <button onClick={toggleDarkMode} className="flex h-10 w-10 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-gray-200 text-text-dark-grey dark:bg-gray-700 dark:text-gray-300">
            <Icon name="dark_mode" className="text-xl" />
          </button>
          <button onClick={() => navigateTo(Page.Profile)} className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10" style={{ backgroundImage: `url("${avatarUrl}")` }}></button>
        </div>
      </div>
    </header>
  );
};

export default Header;
