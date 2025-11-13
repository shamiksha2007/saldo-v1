
import React, { useMemo } from 'react';
import { NavigationFunction, Page, Transaction, formatCurrency } from '../types';
import Icon from '../components/Icon';
import Header from '../components/Header';

interface BudgetSetupPageProps {
  navigateTo: NavigationFunction;
  toggleDarkMode: () => void;
  transactions: Transaction[];
  addTransaction: (transaction: Omit<Transaction, 'id' | 'created_at' | 'user_id'>) => Promise<void>;
  onDeleteTransaction: (id: string) => Promise<void>;
}

const BudgetSetupPage: React.FC<BudgetSetupPageProps> = ({ navigateTo, toggleDarkMode, transactions, addTransaction, onDeleteTransaction }) => {
    
    const monthlyData = useMemo(() => {
        const now = new Date();
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
        const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);

        const monthlyTransactions = transactions.filter(t => {
            const txDate = new Date(t.date);
            return txDate >= startOfMonth && txDate <= endOfMonth;
        });
        
        const incomeItems = monthlyTransactions.filter(t => t.type === 'income');
        const expenseItems = monthlyTransactions.filter(t => t.type === 'expense');
        const allInvestmentItems = monthlyTransactions.filter(t => t.type === 'investment');
        const goalContributionItems = allInvestmentItems.filter(t => t.category === 'Goal Contribution');
        const investmentItems = allInvestmentItems.filter(t => t.category !== 'Goal Contribution');


        const totalIncome = incomeItems.reduce((sum, t) => sum + t.amount, 0);
        const totalExpenses = expenseItems.reduce((sum, t) => sum + t.amount, 0);
        const totalInvestments = investmentItems.reduce((sum, t) => sum + t.amount, 0);
        const totalGoalContributions = goalContributionItems.reduce((sum,t) => sum + t.amount, 0);

        const netBalance = totalIncome - totalExpenses - totalInvestments - totalGoalContributions;

        const expensePercentage = totalIncome > 0 ? (totalExpenses / totalIncome) * 100 : 0;
        const investmentPercentage = totalIncome > 0 ? (totalInvestments / totalIncome) * 100 : 0;
        const goalPercentage = totalIncome > 0 ? (totalGoalContributions / totalIncome) * 100 : 0;
        
        return { incomeItems, expenseItems, investmentItems, goalContributionItems, totalIncome, totalExpenses, totalInvestments, totalGoalContributions, netBalance, expensePercentage, investmentPercentage, goalPercentage };
    }, [transactions]);

    return (
        <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
            <Header navigateTo={navigateTo} toggleDarkMode={toggleDarkMode} activePage={Page.BudgetSetup} />
            <main className="layout-container flex h-full grow flex-col px-4 sm:px-6 lg:px-8">
                <div className="flex-1 w-full max-w-7xl mx-auto py-8">
                    <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
                        <div className="flex min-w-72 flex-col gap-2">
                            <p className="text-text-light dark:text-white text-4xl font-black leading-tight tracking-[-0.033em]">Your Monthly Budget</p>
                            <p className="text-gray-500 dark:text-gray-400 text-base font-normal leading-normal">Review your income, expenses, and investments for this month.</p>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                            <BudgetColumn title="Monthly Income" items={monthlyData.incomeItems} type="income" onAdd={addTransaction} onDelete={onDeleteTransaction} />
                            <BudgetColumn title="Monthly Expenses" items={monthlyData.expenseItems} type="expense" onAdd={addTransaction} onDelete={onDeleteTransaction}/>
                            <BudgetColumn title="Investments" items={monthlyData.investmentItems} type="investment" onAdd={addTransaction} onDelete={onDeleteTransaction}/>
                             <BudgetColumn title="Goal Contributions" items={monthlyData.goalContributionItems} type="investment" onAdd={() => alert("Add contributions from the Goals page.")} onDelete={onDeleteTransaction}/>
                        </div>
                        <div className="lg:col-span-1">
                            <div className="sticky top-24 p-6 bg-white dark:bg-card-dark rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
                                <h3 className="text-lg font-bold mb-4 text-text-light dark:text-white">Your Monthly Summary</h3>
                                <div className="relative w-48 h-48 mx-auto mb-6">
                                    <svg className="w-full h-full" viewBox="0 0 36 36" transform="rotate(-90 18 18)">
                                        <path className="text-gray-200 dark:text-gray-700" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3"></path>
                                        <path className="text-red-500" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831" fill="none" stroke="currentColor" strokeDasharray={`${monthlyData.expensePercentage}, 100`} strokeDashoffset="0" strokeWidth="3"></path>
                                        <path className="text-blue-500" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831" fill="none" stroke="currentColor" strokeDasharray={`${monthlyData.investmentPercentage}, 100`} strokeDashoffset={-monthlyData.expensePercentage} strokeWidth="3"></path>
                                        <path className="text-yellow-500" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831" fill="none" stroke="currentColor" strokeDasharray={`${monthlyData.goalPercentage}, 100`} strokeDashoffset={-(monthlyData.expensePercentage + monthlyData.investmentPercentage)} strokeWidth="3"></path>
                                    </svg>
                                    <div className="absolute inset-0 flex flex-col items-center justify-center" style={{transform: 'rotate(90deg)'}}>
                                        <span className="text-gray-500 dark:text-gray-400 text-sm">Net Balance</span>
                                        <span className={`text-2xl font-bold ${monthlyData.netBalance >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>{formatCurrency(monthlyData.netBalance)}</span>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                   <SummaryRow color="green" label="Total Income" value={monthlyData.totalIncome} />
                                   <SummaryRow color="red" label="Total Expenses" value={monthlyData.totalExpenses} />
                                   <SummaryRow color="blue" label="Total Investments" value={monthlyData.totalInvestments} />
                                   <SummaryRow color="yellow" label="Goal Contributions" value={monthlyData.totalGoalContributions} />
                                </div>
                                <div className="mt-6 text-center p-4 bg-primary/20 dark:bg-primary/30 rounded-lg">
                                    <p className="font-semibold text-sm text-text-light dark:text-gray-100">
                                        {monthlyData.netBalance >= 0 ? "You're on the right track! Great job this month." : "You've spent more than you earned this month."}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

type ItemType = 'income' | 'expense' | 'investment';

const BudgetColumn: React.FC<{ title: string; items: Transaction[]; type: ItemType; onAdd: (t: Omit<Transaction, 'id'|'created_at'|'user_id'>) => void; onDelete: (id: string) => void; }> = ({ title, items, type, onAdd, onDelete }) => {
    const isGoalsColumn = title === 'Goal Contributions';
    return (
        <div className="flex flex-col gap-4">
            <h2 className="text-text-light dark:text-white text-[22px] font-bold leading-tight tracking-[-0.015em]">{title}</h2>
            <div className="flex flex-col gap-4">
                {items.length > 0 ? items.map((item) => <BudgetItemCard key={item.id} item={item} type={type} onDelete={onDelete} />) : (
                    <div className="flex items-center justify-center text-center p-6 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl bg-white/50 dark:bg-background-dark/50">
                        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">No {isGoalsColumn ? 'contributions' : type + 's'} added for this month yet.</p>
                    </div>
                )}
                {!isGoalsColumn && (
                    <button onClick={() => {
                        const amount = prompt(`Enter amount for new ${type}:`);
                        if (amount && !isNaN(parseFloat(amount))) {
                            const description = prompt(`Enter description for new ${type}:`);
                            onAdd({
                                amount: parseFloat(amount),
                                category: type,
                                date: new Date().toISOString().split('T')[0],
                                description: description || 'New Entry',
                                type: type,
                            });
                        }
                    }} className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 px-4 bg-primary/20 text-primary-dark dark:bg-primary/30 dark:text-primary-light gap-2 text-sm font-bold leading-normal tracking-[0.015em] hover:bg-primary/30 dark:hover:bg-primary/40">
                        <Icon name="add" className="text-text-light dark:text-gray-100" />
                        <span className="truncate text-text-light dark:text-gray-100">Add {type.charAt(0).toUpperCase() + type.slice(1)}</span>
                    </button>
                )}
            </div>
        </div>
    );
};

const BudgetItemCard: React.FC<{ item: Transaction; type: ItemType; onDelete: (id: string) => void; }> = ({ item, type, onDelete }) => {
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
                <p className={`${colorClasses[type]} text-lg font-bold leading-normal`}>{formatCurrency(item.amount)}</p>
            </div>
            <div className="flex flex-col justify-start gap-2">
                <button onClick={() => onDelete(item.id)} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"><Icon name="delete" className="text-base" /></button>
            </div>
        </div>
    );
};

const SummaryRow: React.FC<{color: 'green' | 'red' | 'blue' | 'yellow', label: string, value: number}> = ({color, label, value}) => {
    const colorClasses = {
        green: 'bg-green-50 dark:bg-green-900/30 text-green-800 dark:text-green-300',
        red: 'bg-red-50 dark:bg-red-900/30 text-red-800 dark:text-red-300',
        blue: 'bg-blue-50 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300',
        yellow: 'bg-yellow-50 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300',
    }
    const dotClasses = {
        green: 'bg-green-500',
        red: 'bg-red-500',
        blue: 'bg-blue-500',
        yellow: 'bg-yellow-500',
    }
    return (
         <div className={`flex justify-between items-center p-3 rounded-lg ${colorClasses[color]}`}>
            <div className="flex items-center gap-3">
                <div className={`w-2 h-2 rounded-full ${dotClasses[color]}`}></div>
                <span className="font-medium">{label}</span>
            </div>
            <span className="font-bold dark:text-gray-200">{formatCurrency(value)}</span>
        </div>
    )
}

export default BudgetSetupPage;