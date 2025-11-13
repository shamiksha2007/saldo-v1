
import React, { useState, useMemo } from 'react';
import { NavigationFunction, Page, Transaction, formatCurrency } from '../types';
import Icon from '../components/Icon';
import Header from '../components/Header';

interface WalletPageProps {
  navigateTo: NavigationFunction;
  toggleDarkMode: () => void;
  transactions: Transaction[];
  addTransaction: (transaction: Omit<Transaction, 'id' | 'created_at' | 'user_id'>) => Promise<void>;
  onDeleteTransaction: (id: string) => Promise<void>;
}

const WalletPage: React.FC<WalletPageProps> = ({ navigateTo, toggleDarkMode, transactions, addTransaction, onDeleteTransaction }) => {
    const [transactionType, setTransactionType] = useState<'income'|'expense'|'investment'>('expense');
    const [amount, setAmount] = useState('');
    const [category, setCategory] = useState('');
    const [description, setDescription] = useState('');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const currentBalance = useMemo(() => {
        return transactions.reduce((balance, t) => {
            if(t.type === 'income') return balance + t.amount;
            if(t.type === 'expense') return balance - t.amount;
            return balance; // Investments are considered asset transfers, not affecting cash balance
        }, 0);
    }, [transactions]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if(!amount || !category) {
            alert('Please fill in amount and category.');
            return;
        }
        setIsSubmitting(true);
        await addTransaction({
            amount: parseFloat(amount),
            type: transactionType,
            category,
            description,
            date
        });
        // Reset form
        setAmount('');
        setCategory('');
        setDescription('');
        setDate(new Date().toISOString().split('T')[0]);
        setIsSubmitting(false);
    }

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
                            <form onSubmit={handleSubmit} className="flex flex-col gap-6 rounded-xl bg-white p-6 shadow-[0_4px_12px_rgba(0,0,0,0.05)] dark:bg-gray-800 dark:border dark:border-gray-700">
                                <h3 className="text-xl font-bold text-text-light dark:text-gray-200">Add Transaction</h3>
                                <div className="flex h-10 items-center justify-center rounded-lg bg-gray-100 p-1 dark:bg-gray-700">
                                    {(['income', 'expense', 'investment'] as const).map(type => (
                                        <label key={type} className="flex h-full flex-1 cursor-pointer items-center justify-center overflow-hidden rounded-md px-2 text-sm font-medium text-gray-500 has-[:checked]:bg-white has-[:checked]:text-text-light has-[:checked]:shadow-sm dark:text-gray-400 dark:has-[:checked]:bg-gray-600 dark:has-[:checked]:text-white capitalize">
                                            <span className="truncate">{type}</span>
                                            <input className="invisible w-0" name="transaction-type" type="radio" value={type} checked={transactionType === type} onChange={() => setTransactionType(type)} />
                                        </label>
                                    ))}
                                </div>
                                <div className="flex flex-col gap-4">
                                    <FormInput label="Amount" type="number" placeholder="₹500.00" value={amount} onChange={setAmount} required />
                                    <FormInput label="Category" placeholder="e.g., Groceries" value={category} onChange={setCategory} required />
                                    <FormInput label="Description (Optional)" placeholder="e.g., Weekly shopping" value={description} onChange={setDescription} />
                                    <FormInput label="Date" type="date" value={date} onChange={setDate} required />
                                </div>
                                <button type="submit" disabled={isSubmitting} className="flex h-12 w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-primary text-sm font-bold text-white transition-colors hover:bg-opacity-90 disabled:opacity-50">
                                    {isSubmitting ? 'Adding...' : 'Add Transaction'}
                                </button>
                            </form>
                        </div>
                        <div className="flex flex-col gap-8 lg:col-span-2">
                            <div className="rounded-xl bg-white p-6 shadow-[0_4px_12px_rgba(0,0,0,0.05)] dark:bg-gray-800 dark:border dark:border-gray-700">
                                <p className="mb-2 text-base font-medium text-gray-500 dark:text-gray-400">Current Balance</p>
                                <p className="text-5xl font-extrabold text-text-light dark:text-white">{formatCurrency(currentBalance)}</p>
                            </div>
                            <div className="flex flex-col">
                                <h3 className="mb-4 text-xl font-bold text-text-light dark:text-gray-200">Recent Activity</h3>
                                <div className="space-y-3">
                                    {transactions.length > 0 ? (
                                        transactions.map((activity) => <ActivityItem key={activity.id} {...activity} onDelete={onDeleteTransaction} />)
                                    ) : (
                                        <p className="text-center text-gray-500 dark:text-gray-400 py-8">No transactions yet. Add one to get started!</p>
                                    )}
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

const FormInput: React.FC<{label: string, value: string, onChange: (val: string) => void, placeholder?: string, type?: string, required?: boolean}> = ({label, value, onChange, placeholder, type="text", required=false}) => (
    <label className="flex flex-col">
        <p className="pb-2 text-sm font-medium text-text-light dark:text-gray-300">{label}</p>
        <input className="form-input h-12 w-full flex-1 resize-none overflow-hidden rounded-lg border-border-light bg-background-light p-3 text-sm text-text-light placeholder:text-gray-400 focus:border-primary focus:ring-2 focus:ring-primary/50 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:focus:border-primary" 
        type={type} placeholder={placeholder} value={value} onChange={e => onChange(e.target.value)} required={required} />
    </label>
);

const ActivityItem: React.FC<Transaction & { onDelete: (id: string) => void }> = ({ id, type, description, category, date, amount, onDelete }) => {
    const colorMapping = {
        investment: { name: 'purple', icon: 'trending_up' },
        expense: { name: 'red', icon: 'shopping_cart' },
        income: { name: 'green', icon: 'work' },
    };
    
    const colorClasses = {
        purple: { bg: 'bg-purple-100 dark:bg-purple-900/50', text: 'text-purple-500 dark:text-purple-300', amount: 'text-purple-600 dark:text-purple-400' },
        red: { bg: 'bg-red-100 dark:bg-red-900/50', text: 'text-red-500 dark:text-red-300', amount: 'text-red-600 dark:text-red-400' },
        green: { bg: 'bg-green-100 dark:bg-green-900/50', text: 'text-green-500 dark:text-green-300', amount: 'text-green-600 dark:text-green-400' },
    };

    const itemDetails = colorMapping[type];
    const itemColor = colorClasses[itemDetails.name as 'purple'|'red'|'green'];
    const title = description || category;

    return (
        <div className="group flex items-center justify-between rounded-lg bg-white p-4 shadow-[0_4px_12px_rgba(0,0,0,0.05)] dark:bg-gray-800 dark:border dark:border-gray-700">
            <div className="flex items-center gap-4">
                <div className={`flex h-10 w-10 items-center justify-center rounded-full ${itemColor.bg} ${itemColor.text}`}>
                    <Icon name={itemDetails.icon} />
                </div>
                <div>
                    <p className="font-semibold text-text-light dark:text-white capitalize">{title}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })}</p>
                </div>
            </div>
            <div className="flex items-center gap-4">
                 <p className={`font-bold ${itemColor.amount}`}>
                    {type === 'income' ? `+` : `-`}{formatCurrency(amount)}
                </p>
                <button onClick={() => onDelete(id)} className="p-2 rounded-full text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Icon name="delete" className="text-base" />
                </button>
            </div>
        </div>
    );
};

export default WalletPage;
