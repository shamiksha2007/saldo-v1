
import React from 'react';
import { NavigationFunction, Page } from '../types';
import Icon from '../components/Icon';
import Header from '../components/Header';

interface DashboardPageProps {
  navigateTo: NavigationFunction;
  toggleDarkMode: () => void;
}

const DashboardPage: React.FC<DashboardPageProps> = ({ navigateTo, toggleDarkMode }) => {
  return (
     <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
        <Header navigateTo={navigateTo} toggleDarkMode={toggleDarkMode} activePage={Page.Dashboard} />
        <main className="flex-grow px-4 sm:px-8 md:px-12 lg:px-20 xl:px-40 py-5">
            <div className="flex flex-col max-w-[960px] mx-auto w-full gap-8">
                <div className="flex flex-wrap justify-between gap-4 items-center">
                    <h1 className="text-text-light dark:text-white text-4xl font-black leading-tight tracking-[-0.033em] min-w-72">Dashboard</h1>
                    <button onClick={() => navigateTo(Page.Wallet)} className="flex items-center gap-2 px-4 py-2 bg-primary text-white text-sm font-semibold rounded-lg shadow-sm hover:bg-primary/90">
                        <Icon name="add_circle" className="text-base" />
                        Add Transaction
                    </button>
                </div>

                <div className="bg-white dark:bg-background-dark/80 rounded-xl shadow-sm p-6 border border-gray-200 dark:border-gray-700">
                    <h3 className="text-lg font-bold text-text-light dark:text-white mb-1">Financial Insights by Stitch AI</h3>
                    <p className="text-sm text-[#4e7397] dark:text-gray-400 mb-4">Your personalized financial tips</p>
                    <div className="flex overflow-x-auto [-ms-scrollbar-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden -mx-6 px-2">
                        <div className="flex items-stretch p-4 gap-4">
                            <InsightCard icon="savings" title="Review Subscriptions" text="You could save $50/month by reviewing your recurring subscriptions." color="blue"/>
                            <InsightCard icon="restaurant" title="Dining Out Spending" text="High spending on 'Dining Out' this month. Consider setting a budget." color="pink"/>
                            <InsightCard icon="credit_card_off" title="Lower Credit Card Interest" text="You might be eligible for a lower interest rate on your credit card." color="green"/>
                            <InsightCard icon="account_balance" title="Emergency Fund Status" text="You are 85% of the way to your emergency fund goal. Keep it up!" color="orange"/>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <StatCard title="Total Income" value="$5,000" change="+5% vs last month" changeType="increase" />
                    <StatCard title="Total Expenses" value="$2,500" change="+12% vs last month" changeType="decrease" />
                    <StatCard title="Goals Progress" value="$12,000" change="+8% vs last month" changeType="increase" />
                    <StatCard title="Investments Value" value="$25,000" change="+2% vs last month" changeType="increase" />
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 flex flex-col gap-4 rounded-xl p-6 bg-white dark:bg-background-dark/80 border border-gray-200 dark:border-gray-700 shadow-sm">
                        <div className="flex justify-between items-center">
                            <h3 className="text-text-light dark:text-white text-lg font-bold">Expense Breakdown</h3>
                             <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg text-xs">
                                <button className="px-3 py-1 rounded-md bg-white dark:bg-gray-700 text-primary font-semibold shadow-sm">Month</button>
                                <button className="px-3 py-1 rounded-md text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700/50">Quarter</button>
                                <button className="px-3 py-1 rounded-md text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700/50">Year</button>
                            </div>
                        </div>
                        <div className="flex-1 flex items-center justify-center">
                            <img className="max-h-[280px]" alt="Doughnut chart showing expense categories: 40% Housing, 20% Groceries, 15% Transport, 10% Entertainment, 15% Other." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAa1TSE6sveKYRROwIElrtY1tBP3b7Coayothzl_rOINoLWNm4fckV6i0tfLoP0lAJ0Vf7cTzT8-v6zualuCVEQTDNHxuZZ3wFe7Fh56hjIOPu86K7ynyuigGfvPebS5gjVgJmVeALCVdEE9ovTHccUD2bkqPRRvVQcEcmRIzdhiTPzOG8wRIBe2-axb0v1NgV8R_jlIzxGm9z42zjBf8yBOLgzwu5bmvWaIBq0L8-74jx0T5oa_DaskvdJL7RObQ1l3Xr7QBdgHv8"/>
                        </div>
                    </div>
                    <div className="flex flex-col gap-4 rounded-xl p-6 bg-white dark:bg-background-dark/80 border border-gray-200 dark:border-gray-700 shadow-sm">
                        <h3 className="text-text-light dark:text-white text-lg font-bold">Reminders & Upcoming</h3>
                        <div className="flex flex-col gap-4">
                           <ReminderItem icon="receipt_long" title="Upcoming Bill: Netflix" subtitle="Due in 3 days" amount="$15.99" color="orange" />
                           <ReminderItem icon="flag" title="Goal: Emergency Fund" subtitle="Nearing target" color="pink" />
                           <ReminderItem icon="credit_card" title="Payment: Visa Card" subtitle="Due on 25th" amount="$250.00" color="blue" />
                           <ReminderItem icon="savings" title="Investment Deposit" subtitle="Scheduled for tomorrow" color="green" />
                        </div>
                    </div>
                </div>

                <div className="flex flex-col gap-4 rounded-xl p-6 bg-white dark:bg-background-dark/80 border border-gray-200 dark:border-gray-700 shadow-sm">
                    <div className="flex flex-wrap justify-between items-center gap-3">
                        <h3 className="text-text-light dark:text-white text-lg font-bold">Financial Goal Tracker</h3>
                        <button onClick={() => navigateTo(Page.Goals)} className="text-primary text-sm font-semibold">View All Goals</button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <GoalTrackerItem title="Saving for a Vacation" percentage={75} current="$1,500" total="$2,000" />
                        <GoalTrackerItem title="New Car Down Payment" percentage={40} current="$4,000" total="$10,000" />
                    </div>
                </div>

                <footer className="text-center py-8 mt-8 border-t border-gray-200 dark:border-gray-700">
                    <p className="text-gray-500 dark:text-gray-400 text-sm font-semibold">Balance. Track. Grow.</p>
                </footer>
            </div>
        </main>
    </div>
  );
};

// Sub-components for better organization
const InsightCard: React.FC<{icon: string, title: string, text: string, color: 'blue'|'pink'|'green'|'orange'}> = ({icon, title, text, color}) => {
    const colorClasses = {
        blue: 'bg-blue-50 dark:bg-blue-900/30 border-blue-200 dark:border-blue-800 text-blue-500',
        pink: 'bg-pink-50 dark:bg-pink-900/30 border-pink-200 dark:border-pink-800 text-pink-500',
        green: 'bg-green-50 dark:bg-green-900/30 border-green-200 dark:border-green-800 text-green-500',
        orange: 'bg-orange-50 dark:bg-orange-900/30 border-orange-200 dark:border-orange-800 text-orange-500',
    }
    return (
         <div className={`flex h-full flex-1 flex-col gap-3 rounded-lg min-w-60 p-4 border ${colorClasses[color]}`}>
            <Icon name={icon} />
            <p className="text-text-light dark:text-gray-200 text-base font-medium leading-normal">{title}</p>
            <p className="text-[#4e7397] dark:text-gray-400 text-sm font-normal leading-normal">{text}</p>
        </div>
    );
};

const StatCard: React.FC<{title: string, value: string, change: string, changeType: 'increase'|'decrease'}> = ({ title, value, change, changeType }) => {
    const isIncrease = changeType === 'increase';
    const changeColor = isIncrease ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400';
    const changeIcon = isIncrease ? 'arrow_upward' : 'arrow_downward';
    return (
        <div className="flex flex-col gap-2 rounded-xl p-6 bg-white dark:bg-background-dark/80 border border-gray-200 dark:border-gray-700 shadow-sm">
            <p className="text-[#4e7397] dark:text-gray-400 text-sm font-medium leading-normal">{title}</p>
            <p className="text-text-light dark:text-white tracking-light text-3xl font-bold leading-tight">{value}</p>
            <p className={`${changeColor} text-sm font-medium leading-normal flex items-center gap-1`}>
                <Icon name={changeIcon} className="text-base" />
                {change}
            </p>
        </div>
    );
};

const ReminderItem: React.FC<{icon: string, title: string, subtitle: string, amount?: string, color: 'orange'|'pink'|'blue'|'green'}> = ({icon, title, subtitle, amount, color}) => {
     const colorClasses = {
        orange: 'bg-orange-100 dark:bg-orange-900/40 text-orange-500 dark:text-orange-400',
        pink: 'bg-pink-100 dark:bg-pink-900/40 text-pink-500 dark:text-pink-400',
        blue: 'bg-blue-100 dark:bg-blue-900/40 text-blue-500 dark:text-blue-400',
        green: 'bg-green-100 dark:bg-green-900/40 text-green-500 dark:text-green-400',
    }
    return (
        <div className="flex items-start gap-4">
            <div className={`flex items-center justify-center size-10 rounded-full ${colorClasses[color]}`}>
                <Icon name={icon}/>
            </div>
            <div className="flex-1">
                <p className="font-semibold text-sm text-text-light dark:text-gray-200">{title}</p>
                <p className="text-sm text-[#4e7397] dark:text-gray-400">{subtitle}</p>
            </div>
            {amount && <p className="text-sm font-bold text-text-light dark:text-gray-200">{amount}</p>}
        </div>
    );
}

const GoalTrackerItem: React.FC<{title: string, percentage: number, current: string, total: string}> = ({title, percentage, current, total}) => (
    <div className="flex flex-col gap-3">
        <div className="flex justify-between items-baseline">
            <p className="font-semibold text-text-light dark:text-gray-200">{title}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">{percentage}% Complete</p>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
            <div className="bg-primary h-2.5 rounded-full" style={{ width: `${percentage}%` }}></div>
        </div>
        <p className="text-sm text-gray-500 dark:text-gray-400 text-right">{current} / {total}</p>
    </div>
);


export default DashboardPage;
