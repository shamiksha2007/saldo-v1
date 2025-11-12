
import React, { useState } from 'react';
import { NavigationFunction, Page } from '../types';
import Icon from '../components/Icon';
import Header from '../components/Header';

interface WalletPageProps {
  navigateTo: NavigationFunction;
  toggleDarkMode: () => void;
}

const recentActivity = [
    { type: 'investment', title: 'Stock Purchase: AAPL', date: 'Oct 27, 2023', amount: -200.00, icon: 'trending_up', color: 'purple' },
    { type: 'expense', title: 'Grocery Store', date: 'Oct 26, 2023', amount: -75.50, icon: 'shopping_cart', color: 'red' },
    { type: 'income', title: 'Monthly Salary', date: 'Oct 25, 2023', amount: 2500.00, icon: 'work', color: 'green' },
    { type: 'expense', title: 'Electricity Bill', date: 'Oct 22, 2023', amount: -45.20, icon: 'receipt_long', color: 'red' },
];

const WalletPage: React.FC<WalletPageProps> = ({ navigateTo, toggleDarkMode }) => {
    const [transactionType, setTransactionType] = useState('Expense');
    const [amount, setAmount] = useState('');
    const [category, setCategory] = useState('');
    const [description, setDescription] = useState('');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

    return (
        <div className="relative flex min-h-screen w-full flex-col">
            <Header navigateTo={navigateTo} toggleDarkMode={toggleDarkMode} activePage={Page.Wallet} />
            <main className="flex-grow">
                <div className="container mx-auto px-4 py-8">
                    <div className="flex flex-wrap justify-between gap-4 items-center mb-8">
                        <h1 className="text-text-light dark:text-gray-200 text-4xl font-black tracking-tight">My Wallet</h1>
                    </div>
                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                        <div className="lg:col-span-1">
                            <div className="flex flex-col gap-6 rounded-xl bg-white p-6 shadow-[0_4px_12px_rgba(0,0,0,0.05)] dark:bg-gray-800 dark:border dark:border-gray-700">
                                <h3 className="text-xl font-bold text-text-light dark:text-gray-200">Add Transaction</h3>
                                <div className="flex h-10 items-center justify-center rounded-lg bg-gray-100 p-1 dark:bg-gray-700">
                                    {['Income', 'Expense', 'Investment'].map(type => (
                                        <label key={type} className="flex h-full flex-1 cursor-pointer items-center justify-center overflow-hidden rounded-md px-2 text-sm font-medium text-gray-500 has-[:checked]:bg-white has-[:checked]:text-text-light has-[:checked]:shadow-sm dark:text-gray-400 dark:has-[:checked]:bg-gray-600 dark:has-[:checked]:text-white">
                                            <span className="truncate">{type}</span>
                                            <input className="invisible w-0" name="transaction-type" type="radio" value={type} checked={transactionType === type} onChange={() => setTransactionType(type)} />
                                        </label>
                                    ))}
                                </div>
                                <div className="flex flex-col gap-4">
                                    <FormInput label="Amount" placeholder="$50.00" value={amount} onChange={setAmount} />
                                    <FormSelect label="Category" value={category} onChange={setCategory} options={['Groceries', 'Salary', 'Rent', 'Utilities', 'Stocks', 'Cryptocurrency']} />
                                    <FormInput label="Description (Optional)" placeholder="e.g., Weekly groceries" value={description} onChange={setDescription} />
                                    <FormInput label="Date" type="date" value={date} onChange={setDate} />
                                </div>
                                <button className="flex h-12 w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-primary text-sm font-bold text-white transition-colors hover:bg-opacity-90">Add Transaction</button>
                            </div>
                        </div>
                        <div className="flex flex-col gap-8 lg:col-span-2">
                            <div className="flex items-center gap-4 rounded-xl border border-pastel-yellow/50 bg-pastel-yellow/20 p-4 dark:bg-yellow-900/30 dark:border-yellow-800">
                                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-pastel-yellow text-text-light dark:bg-yellow-500 dark:text-black">
                                    <Icon name="lightbulb" className="text-lg" />
                                </div>
                                <p className="text-sm font-medium text-text-light dark:text-yellow-200">You've spent 80% of your food budget this month.</p>
                            </div>
                            <div className="rounded-xl bg-white p-6 shadow-[0_4px_12px_rgba(0,0,0,0.05)] dark:bg-gray-800 dark:border dark:border-gray-700">
                                <p className="mb-2 text-base font-medium text-gray-500 dark:text-gray-400">Current Balance</p>
                                <p className="text-5xl font-extrabold text-text-light dark:text-white">$1,234.56</p>
                            </div>
                            <div className="flex flex-col">
                                <h3 className="mb-4 text-xl font-bold text-text-light dark:text-gray-200">Recent Activity</h3>
                                <div className="space-y-3">
                                    {recentActivity.map((activity, index) => <ActivityItem key={index} {...activity} />)}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <footer className="sticky bottom-0 mt-auto w-full border-t border-solid border-border-light bg-background-light py-3 dark:border-gray-800 dark:bg-background-dark">
                <div className="container mx-auto px-4 text-center">
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Balance. Track. Grow.</p>
                </div>
            </footer>
        </div>
    );
};

const FormInput: React.FC<{label: string, value: string, onChange: (val: string) => void, placeholder?: string, type?: string}> = ({label, value, onChange, placeholder, type="text"}) => (
    <label className="flex flex-col">
        <p className="pb-2 text-sm font-medium text-text-light dark:text-gray-300">{label}</p>
        <input className="form-input h-12 w-full flex-1 resize-none overflow-hidden rounded-lg border-border-light bg-background-light p-3 text-sm text-text-light placeholder:text-gray-400 focus:border-primary focus:ring-2 focus:ring-primary/50 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:focus:border-primary" 
        type={type} placeholder={placeholder} value={value} onChange={e => onChange(e.target.value)} />
    </label>
);

const FormSelect: React.FC<{label: string, value: string, onChange: (val: string) => void, options: string[]}> = ({label, value, onChange, options}) => (
    <label className="flex flex-col">
        <p className="pb-2 text-sm font-medium text-text-light dark:text-gray-300">{label}</p>
        <select value={value} onChange={e => onChange(e.target.value)} className="form-select h-12 w-full flex-1 resize-none overflow-hidden rounded-lg border-border-light bg-background-light p-3 text-sm text-text-light placeholder:text-gray-400 focus:border-primary focus:ring-2 focus:ring-primary/50 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:focus:border-primary">
            <option value="">Select a category...</option>
            {options.map(opt => <option key={opt} value={opt.toLowerCase()}>{opt}</option>)}
        </select>
    </label>
);

const ActivityItem: React.FC<{ icon: string; title: string; date: string; amount: number; color: string; }> = ({ icon, title, date, amount, color }) => {
    const colorClasses = {
        purple: { bg: 'bg-pastel-purple/20 dark:bg-purple-900/50', text: 'text-pastel-purple dark:text-purple-300', amount: 'text-pastel-purple dark:text-purple-400' },
        red: { bg: 'bg-pastel-red/20 dark:bg-red-900/50', text: 'text-pastel-red dark:text-red-300', amount: 'text-pastel-red dark:text-red-400' },
        green: { bg: 'bg-pastel-green/20 dark:bg-green-900/50', text: 'text-pastel-green dark:text-green-300', amount: 'text-pastel-green dark:text-green-400' },
    }[color] || { bg: 'bg-gray-200', text: 'text-gray-500', amount: 'text-gray-800' };

    return (
        <div className="flex items-center justify-between rounded-lg bg-white p-4 shadow-[0_4px_12px_rgba(0,0,0,0.05)] dark:bg-gray-800 dark:border dark:border-gray-700">
            <div className="flex items-center gap-4">
                <div className={`flex h-10 w-10 items-center justify-center rounded-full ${colorClasses.bg} ${colorClasses.text}`}>
                    <Icon name={icon} />
                </div>
                <div>
                    <p className="font-semibold text-text-light dark:text-white">{title}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{date}</p>
                </div>
            </div>
            <p className={`font-bold ${colorClasses.amount}`}>
                {amount > 0 ? `+$${amount.toFixed(2)}` : `-$${Math.abs(amount).toFixed(2)}`}
            </p>
        </div>
    );
};


export default WalletPage;
