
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
