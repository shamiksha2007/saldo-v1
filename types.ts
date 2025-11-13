
import type { User } from '@supabase/supabase-js';

export enum Page {
  Dashboard = 'DASHBOARD',
  OnboardingEmployment = 'ONBOARDING_EMPLOYMENT',
  Profile = 'PROFILE',
  BudgetSetup = 'BUDGET_SETUP',
  Goals = 'GOALS',
  Wallet = 'WALLET',
  Calendar = 'CALENDAR',
}

export type NavigationFunction = (page: Page) => void;

export interface Transaction {
  id: string;
  created_at: string;
  user_id: string;
  date: string; // YYYY-MM-DD
  type: 'income' | 'expense' | 'investment';
  amount: number;
  category: string;
  description?: string;
}

export interface Goal {
  id: string;
  created_at: string;
  user_id: string;
  title: string;
  current_amount: number;
  total_amount: number;
  target_date?: string;
}

export interface Profile {
  id: string; // user_id
  full_name: string;
  age?: number;
  phone?: string;
  gender?: string;
  avatar_url?: string;
}

export interface Reminder {
  id: string;
  created_at: string;
  user_id: string;
  title: string;
  due_date: string; // YYYY-MM-DD
  recurrence: 'none' | 'weekly' | 'monthly' | 'yearly';
}

export const formatCurrency = (amount: number): string => {
  return amount.toLocaleString('en-IN', {
    style: 'currency',
    currency: 'INR'
  });
};