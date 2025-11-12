
import React from 'react';
import { NavigationFunction, Page } from '../types';
import Icon from '../components/Icon';
import Header from '../components/Header';

interface BudgetSetupPageProps {
  navigateTo: NavigationFunction;
  toggleDarkMode: () => void;
}

const BudgetSetupPage: React.FC<BudgetSetupPageProps> = ({ navigateTo, toggleDarkMode }) => {
    const totalIncome = 6200;
    const totalExpenses = 1875;
    const totalInvestments = 500;
    const totalOut = totalExpenses + totalInvestments;
    const netBalance = totalIncome - totalOut;

    const expensePercentage = (totalExpenses / totalIncome) * 100;
    const investmentPercentage = (totalInvestments / totalIncome) * 100;


    return (
        <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
            <Header navigateTo={navigateTo} toggleDarkMode={toggleDarkMode} activePage={Page.BudgetSetup} />
            <main className="layout-container flex h-full grow flex-col px-4 sm:px-6 lg:px-8">
                <div className="flex-1 w-full max-w-7xl mx-auto py-8">
                    <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
                        <div className="flex min-w-72 flex-col gap-2">
                            <p className="text-text-light dark:text-white text-4xl font-black leading-tight tracking-[-0.033em]">Set Up Your Monthly Budget</p>
                            <p className="text-gray-500 dark:text-gray-400 text-base font-normal leading-normal">Add your income sources, recurring expenses, and investments below.</p>
                        </div>
                        <div className="flex items-center gap-3">
                            <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 px-4 bg-gray-200 dark:bg-gray-700 text-text-light dark:text-gray-200 text-sm font-bold leading-normal tracking-[0.015em] hover:bg-gray-300 dark:hover:bg-gray-600">
                                <span>Cancel</span>
                            </button>
                            <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 px-4 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] hover:opacity-90">
                                <span>Save Budget</span>
                            </button>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                            <BudgetColumn title="Monthly Income" items={incomeItems} type="income" onAdd={() => {}} />
                            <BudgetColumn title="Monthly Expenses" items={expenseItems} type="expense" onAdd={() => {}} />
                            <BudgetColumn title="Investments" items={investmentItems} type="investment" onAdd={() => {}} />
                        </div>
                        <div className="lg:col-span-1">
                            <div className="sticky top-24 p-6 bg-white dark:bg-card-dark rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
                                <h3 className="text-lg font-bold mb-4 text-text-light dark:text-white">Your Monthly Summary</h3>
                                <div className="relative w-48 h-48 mx-auto mb-6">
                                    <svg className="w-full h-full" viewBox="0 0 36 36">
                                        <path className="text-gray-200 dark:text-gray-700" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3"></path>
                                        <path className="text-red-500" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831" fill="none" stroke="currentColor" strokeDasharray={`${expensePercentage}, 100`} strokeDashoffset="0" strokeWidth="3"></path>
                                        <path className="text-blue-500" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831" fill="none" stroke="currentColor" strokeDasharray={`${investmentPercentage}, 100`} strokeDashoffset={-expensePercentage} strokeWidth="3"></path>
                                    </svg>
                                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                                        <span className="text-gray-500 dark:text-gray-400 text-sm">Net Balance</span>
                                        <span className="text-2xl font-bold text-green-600 dark:text-green-400">${netBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                   <SummaryRow color="green" label="Total Income" value={totalIncome} />
                                   <SummaryRow color="red" label="Total Expenses" value={totalExpenses} />
                                   <SummaryRow color="blue" label="Total Investments" value={totalInvestments} />
                                </div>
                                <div className="mt-6 text-center p-4 bg-primary/20 dark:bg-primary/30 rounded-lg">
                                    <p className="font-semibold text-sm text-text-light dark:text-gray-100">You're on the right track! Great job this month.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

const incomeItems = [
    { category: 'Salary', description: 'Monthly Salary', amount: 5000.00 },
    { category: 'Freelance', description: 'Web Design Project', amount: 1200.00 }
];
const expenseItems = [
    { category: 'Housing', description: 'Rent', amount: 1800.00 },
    { category: 'Utilities', description: 'Internet Bill', amount: 75.00 }
];
const investmentItems = [
    { category: 'Retirement', description: '401(k) Contribution', amount: 500.00 }
];

interface BudgetItem {
    category: string;
    description: string;
    amount: number;
}

type ItemType = 'income' | 'expense' | 'investment';

const BudgetColumn: React.FC<{ title: string; items: BudgetItem[]; type: ItemType; onAdd: () => void; }> = ({ title, items, type, onAdd }) => {
    return (
        <div className="flex flex-col gap-4">
            <h2 className="text-text-light dark:text-white text-[22px] font-bold leading-tight tracking-[-0.015em]">{title}</h2>
            <div className="flex flex-col gap-4">
                {items.map((item, index) => <BudgetItemCard key={index} item={item} type={type} />)}
                {type === 'investment' && items.length === 0 && (
                     <div className="flex items-center justify-center text-center p-6 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl bg-white/50 dark:bg-background-dark/50">
                        <div className="flex flex-col items-center gap-2">
                            <Icon name="savings" className="text-4xl text-gray-400 dark:text-gray-500" />
                            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">No investments added yet.</p>
                        </div>
                    </div>
                )}
                <button onClick={onAdd} className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 px-4 bg-primary/20 text-primary-dark dark:bg-primary/30 dark:text-primary-light gap-2 text-sm font-bold leading-normal tracking-[0.015em] hover:bg-primary/30 dark:hover:bg-primary/40">
                    <Icon name="add" className="text-text-light dark:text-gray-100" />
                    <span className="truncate text-text-light dark:text-gray-100">Add {type.charAt(0).toUpperCase() + type.slice(1)}</span>
                </button>
            </div>
        </div>
    );
};

const BudgetItemCard: React.FC<{ item: BudgetItem; type: ItemType; }> = ({ item, type }) => {
    const colorClasses = {
        income: 'text-green-600 dark:text-green-400',
        expense: 'text-red-600 dark:text-red-400',
        investment: 'text-blue-600 dark:text-blue-400'
    };
    return (
        <div className="flex items-stretch justify-between gap-4 rounded-xl bg-white dark:bg-card-dark p-4 shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="flex flex-col gap-1 flex-1">
                <p className="text-gray-500 dark:text-gray-400 text-sm font-normal leading-normal">{item.category}</p>
                <p className="text-text-light dark:text-gray-100 text-base font-bold leading-tight">{item.description}</p>
                <p className={`${colorClasses[type]} text-lg font-bold leading-normal`}>${item.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
            </div>
            <div className="flex flex-col justify-start gap-2">
                <button className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"><Icon name="edit" className="text-base" /></button>
                <button className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"><Icon name="delete" className="text-base" /></button>
            </div>
        </div>
    );
};

const SummaryRow: React.FC<{color: 'green' | 'red' | 'blue', label: string, value: number}> = ({color, label, value}) => {
    const colorClasses = {
        green: 'bg-green-50 dark:bg-green-900/30 text-green-800 dark:text-green-300',
        red: 'bg-red-50 dark:bg-red-900/30 text-red-800 dark:text-red-300',
        blue: 'bg-blue-50 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300',
    }
    const dotClasses = {
        green: 'bg-green-500',
        red: 'bg-red-500',
        blue: 'bg-blue-500',
    }
    return (
         <div className={`flex justify-between items-center p-3 rounded-lg ${colorClasses[color]}`}>
            <div className="flex items-center gap-3">
                <div className={`w-2 h-2 rounded-full ${dotClasses[color]}`}></div>
                <span className="font-medium">{label}</span>
            </div>
            <span className="font-bold dark:text-gray-200">${value.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
        </div>
    )
}

export default BudgetSetupPage;
