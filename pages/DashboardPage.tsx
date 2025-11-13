
import React, { useMemo, useState } from 'react';
import { NavigationFunction, Page, Transaction, Goal, Reminder, formatCurrency } from '../types';
import Icon from '../components/Icon';
import Header from '../components/Header';

interface DashboardPageProps {
  navigateTo: NavigationFunction;
  toggleDarkMode: () => void;
  transactions: Transaction[];
  goals: Goal[];
  reminders: Reminder[];
  addReminder: (reminder: Omit<Reminder, 'id' | 'created_at' | 'user_id'>) => Promise<void>;
  updateReminder: (id: string, updates: Partial<Omit<Reminder, 'id' | 'created_at' | 'user_id'>>) => Promise<void>;
  deleteReminder: (id: string) => Promise<void>;
}

const DashboardPage: React.FC<DashboardPageProps> = ({ navigateTo, toggleDarkMode, transactions, goals, reminders, addReminder, updateReminder, deleteReminder }) => {
    const [modalContent, setModalContent] = useState<{ title: string; items: any[]; type: 'transaction' | 'goal' } | null>(null);
    const [isReminderModalOpen, setIsReminderModalOpen] = useState(false);
    const [editingReminder, setEditingReminder] = useState<Reminder | null>(null);

    const monthlyTransactions = useMemo(() => {
        const now = new Date();
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
        return transactions.filter(t => new Date(t.date) >= startOfMonth);
    }, [transactions]);
    
    const financialSummary = useMemo(() => {
        const totalIncome = monthlyTransactions
            .filter(t => t.type === 'income')
            .reduce((sum, t) => sum + t.amount, 0);

        const totalExpenses = monthlyTransactions
            .filter(t => t.type === 'expense')
            .reduce((sum, t) => sum + t.amount, 0);

        const investments = transactions.filter(t => t.type === 'investment');
        const goalContributions = investments.filter(t => t.category === 'Goal Contribution').reduce((sum, t) => sum + t.amount, 0);
        const totalInvestments = investments.filter(t => t.category !== 'Goal Contribution').reduce((sum, t) => sum + t.amount, 0);
        
        return { totalIncome, totalExpenses, totalInvestments, goalsProgress: goalContributions };
    }, [monthlyTransactions, transactions, goals]);

    const openModal = (type: 'income' | 'expenses' | 'goals' | 'investments') => {
        switch (type) {
        case 'income':
            setModalContent({ title: 'Monthly Income', items: monthlyTransactions.filter(t => t.type === 'income'), type: 'transaction' });
            break;
        case 'expenses':
            setModalContent({ title: 'Monthly Expenses', items: monthlyTransactions.filter(t => t.type === 'expense'), type: 'transaction' });
            break;
        case 'goals':
            setModalContent({ title: 'Goals Contributions', items: transactions.filter(t => t.type === 'investment' && t.category === 'Goal Contribution'), type: 'transaction' });
            break;
        case 'investments':
            setModalContent({ title: 'Total Investments', items: transactions.filter(t => t.type === 'investment' && t.category !== 'Goal Contribution'), type: 'transaction' });
            break;
        }
    };
    
    const handleEditReminder = (reminder: Reminder) => {
        setEditingReminder(reminder);
        setIsReminderModalOpen(true);
    };

    const handleAddReminderClick = () => {
        setEditingReminder(null);
        setIsReminderModalOpen(true);
    };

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
                    <h3 className="text-lg font-bold text-text-light dark:text-white mb-1">Financial Insights by Saldo AI</h3>
                    <p className="text-sm text-[#4e7397] dark:text-gray-400 mb-4">Your personalized financial tips</p>
                    <div className="flex overflow-x-auto [-ms-scrollbar-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden -mx-6 px-2">
                        <div className="flex items-stretch p-4 gap-4">
                            <InsightCard icon="savings" title="Review Subscriptions" text="You could save ₹4,000/month by reviewing your recurring subscriptions." color="blue"/>
                            <InsightCard icon="restaurant" title="Dining Out Spending" text="High spending on 'Dining Out' this month. Consider setting a budget." color="pink"/>
                            <InsightCard icon="credit_card_off" title="Lower Credit Card Interest" text="You might be eligible for a lower interest rate on your credit card." color="green"/>
                            <InsightCard icon="account_balance" title="Emergency Fund Status" text="You are 85% of the way to your emergency fund goal. Keep it up!" color="orange"/>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <StatCard title="Income (This Month)" value={formatCurrency(financialSummary.totalIncome)} onClick={() => openModal('income')} />
                    <StatCard title="Expenses (This Month)" value={formatCurrency(financialSummary.totalExpenses)} onClick={() => openModal('expenses')} />
                    <StatCard title="Goals Progress" value={formatCurrency(financialSummary.goalsProgress)} onClick={() => openModal('goals')} />
                    <StatCard title="Total Investments" value={formatCurrency(financialSummary.totalInvestments)} onClick={() => openModal('investments')} />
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
                          {transactions.filter(t => t.type === 'expense').length > 0 ? (
                            <img className="max-h-[280px]" alt="Doughnut chart showing expense categories: 40% Housing, 20% Groceries, 15% Transport, 10% Entertainment, 15% Other." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAa1TSE6sveKYRROwIElrtY1tBP3b7Coayothzl_rOINoLWNm4fckV6i0tfLoP0lAJ0Vf7cTzT8-v6zualuCVEQTDNHxuZZ3wFe7Fh56hjIOPu86K7ynyuigGfvPebS5gjVgJmVeALCVdEE9ovTHccUD2bkqPRRvVQcEcmRIzdhiTPzOG8wRIBe2-axb0v1NgV8R_jlIzxGm9z42zjBf8yBOLgzwu5bmvWaIBq0L8-74jx0T5oa_DaskvdJL7RObQ1l3Xr7QBdgHv8"/>
                          ) : (
                            <p className="text-gray-500 dark:text-gray-400">No expense data for this month.</p>
                          )}
                        </div>
                    </div>
                    <div className="flex flex-col gap-4 rounded-xl p-6 bg-white dark:bg-background-dark/80 border border-gray-200 dark:border-gray-700 shadow-sm">
                        <div className="flex justify-between items-center">
                            <h3 className="text-text-light dark:text-white text-lg font-bold">Reminders & Upcoming</h3>
                            <button onClick={handleAddReminderClick} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700"><Icon name="add" /></button>
                        </div>
                        <div className="flex flex-col gap-4">
                           {reminders.length > 0 ? reminders.map(reminder => (
                               <ReminderItem key={reminder.id} reminder={reminder} onEdit={handleEditReminder} onDelete={deleteReminder} />
                           )) : (
                                <p className="text-sm text-center text-gray-500 dark:text-gray-400 py-4">No upcoming reminders. Add one to stay on track!</p>
                           )}
                        </div>
                    </div>
                </div>

                <div className="flex flex-col gap-4 rounded-xl p-6 bg-white dark:bg-background-dark/80 border border-gray-200 dark:border-gray-700 shadow-sm">
                    <div className="flex flex-wrap justify-between items-center gap-3">
                        <h3 className="text-text-light dark:text-white text-lg font-bold">Financial Goal Tracker</h3>
                        <button onClick={() => navigateTo(Page.Goals)} className="text-primary text-sm font-semibold">View All Goals</button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {goals.length > 0 ? goals.slice(0, 2).map(goal => (
                          <GoalTrackerItem key={goal.id} title={goal.title} percentage={Math.round((goal.current_amount / goal.total_amount) * 100)} current={formatCurrency(goal.current_amount)} total={formatCurrency(goal.total_amount)} />
                        )) : (
                          <p className="text-gray-500 dark:text-gray-400 md:col-span-2">No goals set yet. Go to the Goals page to add one!</p>
                        )}
                    </div>
                </div>

                <footer className="text-center py-8 mt-8 border-t border-gray-200 dark:border-gray-700">
                    <p className="text-gray-500 dark:text-gray-400 text-sm font-semibold">Balance. Track. Grow.</p>
                </footer>
            </div>
        </main>
        {modalContent && <DetailsModal content={modalContent} onClose={() => setModalContent(null)} />}
        {isReminderModalOpen && <ReminderModal reminder={editingReminder} onClose={() => setIsReminderModalOpen(false)} onSave={(data) => {
            if (editingReminder) {
                updateReminder(editingReminder.id, data);
            } else {
                addReminder(data as Omit<Reminder, 'id' | 'created_at' | 'user_id'>);
            }
            setIsReminderModalOpen(false);
        }} />}
    </div>
  );
};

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

const StatCard: React.FC<{title: string, value: string, onClick: () => void}> = ({ title, value, onClick }) => {
    return (
        <button onClick={onClick} className="flex flex-col gap-2 rounded-xl p-6 bg-white dark:bg-background-dark/80 border border-gray-200 dark:border-gray-700 shadow-sm text-left hover:border-primary dark:hover:border-primary transition-colors">
            <p className="text-[#4e7397] dark:text-gray-400 text-sm font-medium leading-normal">{title}</p>
            <p className="text-text-light dark:text-white tracking-light text-3xl font-bold leading-tight">{value}</p>
        </button>
    );
};

const ReminderItem: React.FC<{reminder: Reminder, onEdit: (reminder: Reminder) => void, onDelete: (id: string) => void}> = ({reminder, onEdit, onDelete}) => {
    const dueDate = new Date(reminder.due_date + 'T00:00:00'); // Ensure date is parsed in local timezone
    const now = new Date();
    now.setHours(0,0,0,0);
    const diffTime = dueDate.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    let subtitle = `Due on ${dueDate.toLocaleDateString('en-IN', {day: 'numeric', month: 'short'})}`;
    if (diffDays === 0) subtitle = 'Due today';
    else if (diffDays === 1) subtitle = 'Due tomorrow';
    else if (diffDays > 1 && diffDays < 7) subtitle = `Due in ${diffDays} days`;
    else if (diffDays < 0) subtitle = `Overdue by ${Math.abs(diffDays)} days`;

    const iconColorMap: { [key: string]: string } = {
        'bill': 'orange', 'payment': 'blue', 'goal': 'pink', 'investment': 'green', 'default': 'blue'
    };
    const keyword = ['bill', 'payment', 'goal', 'investment'].find(k => reminder.title.toLowerCase().includes(k)) || 'default';
    const color = iconColorMap[keyword];

    const colorClasses = {
        orange: 'bg-orange-100 dark:bg-orange-900/40 text-orange-500 dark:text-orange-400',
        pink: 'bg-pink-100 dark:bg-pink-900/40 text-pink-500 dark:text-pink-400',
        blue: 'bg-blue-100 dark:bg-blue-900/40 text-blue-500 dark:text-blue-400',
        green: 'bg-green-100 dark:bg-green-900/40 text-green-500 dark:text-green-400',
    }

    return (
        <div className="flex items-start gap-4 group">
            <div className={`flex items-center justify-center size-10 rounded-full ${colorClasses[color as 'orange'|'pink'|'blue'|'green']}`}>
                <Icon name="receipt_long"/>
            </div>
            <div className="flex-1">
                <p className="font-semibold text-sm text-text-light dark:text-gray-200">{reminder.title}</p>
                <p className="text-sm text-[#4e7397] dark:text-gray-400">{subtitle}</p>
            </div>
            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => onEdit(reminder)} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700"><Icon name="edit" className="text-sm"/></button>
                <button onClick={() => onDelete(reminder.id)} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700"><Icon name="delete" className="text-sm"/></button>
            </div>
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

const DetailsModal: React.FC<{ content: { title: string; items: any[]; type: 'transaction' | 'goal' }; onClose: () => void }> = ({ content, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white dark:bg-card-dark rounded-xl shadow-2xl w-full max-w-lg max-h-[80vh] flex flex-col" onClick={e => e.stopPropagation()}>
        <div className="p-6 border-b border-border-light dark:border-border-dark">
          <h3 className="text-lg font-bold text-text-light dark:text-white">{content.title}</h3>
        </div>
        <div className="p-6 overflow-y-auto space-y-4">
          {content.items.length === 0 ? (
            <p className="text-center text-gray-500 dark:text-gray-400">No items to display.</p>
          ) : content.type === 'transaction' ? (
            content.items.map((item: Transaction) => (
              <div key={item.id} className="flex justify-between items-center">
                <div>
                  <p className="font-semibold text-text-light dark:text-gray-200">{item.description || item.category}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{new Date(item.date).toLocaleDateString('en-IN', { timeZone: 'UTC' })}</p>
                </div>
                <p className={`font-bold ${item.type === 'income' ? 'text-green-500' : (item.type === 'expense' ? 'text-red-500' : 'text-blue-500')}`}>{formatCurrency(item.amount)}</p>
              </div>
            ))
          ) : (
            content.items.map((item: Goal) => (
              <div key={item.id} className="flex justify-between items-center">
                <p className="font-semibold text-text-light dark:text-gray-200">{item.title}</p>
                <p className="font-bold text-primary">{formatCurrency(item.current_amount)} / {formatCurrency(item.total_amount)}</p>
              </div>
            ))
          )}
        </div>
        <div className="p-4 border-t border-border-light dark:border-border-dark text-right">
          <button onClick={onClose} className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-text-light dark:text-text-dark text-sm font-semibold rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600">Close</button>
        </div>
      </div>
    </div>
  );
};

const ReminderModal: React.FC<{ reminder: Reminder | null, onClose: () => void, onSave: (data: Partial<Omit<Reminder, 'id' | 'created_at' | 'user_id'>>) => void }> = ({ reminder, onClose, onSave }) => {
    
    // Helper function to get YYYY-MM-DD from a Date object in the user's local timezone
    const getLocalDateString = (date: Date) => {
        const year = date.getFullYear();
        const month = (date.getMonth() + 1).toString().padStart(2, '0');
        const day = date.getDate().toString().padStart(2, '0');
        return `${year}-${month}-${day}`;
    }

    const [title, setTitle] = useState(reminder?.title || '');
    // Use the helper function to avoid timezone issues for the default date
    const [dueDate, setDueDate] = useState(reminder?.due_date || getLocalDateString(new Date()));
    const [recurrence, setRecurrence] = useState<Reminder['recurrence']>(reminder?.recurrence || 'none');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave({ title, due_date: dueDate, recurrence });
    }

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
            <form onSubmit={handleSubmit} className="bg-white dark:bg-card-dark rounded-xl shadow-2xl w-full max-w-sm" onClick={e => e.stopPropagation()}>
                <div className="p-6 border-b border-border-light dark:border-border-dark">
                    <h3 className="text-lg font-bold text-text-light dark:text-white">{reminder ? 'Edit Reminder' : 'Add New Reminder'}</h3>
                </div>
                <div className="p-6 space-y-4">
                     <label className="flex flex-col">
                        <p className="pb-2 text-sm font-medium text-text-light dark:text-gray-300">Title</p>
                        <input className="form-input h-12 w-full rounded-lg border-border-light bg-background-light p-3 text-sm text-text-light placeholder:text-gray-400 focus:border-primary focus:ring-2 focus:ring-primary/50 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:focus:border-primary" type="text" value={title} onChange={e => setTitle(e.target.value)} required autoFocus />
                    </label>
                     <label className="flex flex-col">
                        <p className="pb-2 text-sm font-medium text-text-light dark:text-gray-300">Due Date</p>
                        <input className="form-input h-12 w-full rounded-lg border-border-light bg-background-light p-3 text-sm text-text-light placeholder:text-gray-400 focus:border-primary focus:ring-2 focus:ring-primary/50 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:focus:border-primary" type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} required />
                    </label>
                     <label className="flex flex-col">
                        <p className="pb-2 text-sm font-medium text-text-light dark:text-gray-300">Recurrence</p>
                        <select value={recurrence} onChange={e => setRecurrence(e.target.value as Reminder['recurrence'])} className="form-select h-12 w-full rounded-lg border-border-light bg-background-light p-3 text-sm text-text-light placeholder:text-gray-400 focus:border-primary focus:ring-2 focus:ring-primary/50 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:focus:border-primary">
                            <option value="none">None</option>
                            <option value="weekly">Weekly</option>
                            <option value="monthly">Monthly</option>
                            <option value="yearly">Yearly</option>
                        </select>
                    </label>
                </div>
                <div className="p-4 flex justify-end gap-3 bg-gray-50 dark:bg-gray-800/50 border-t border-border-light dark:border-border-dark rounded-b-xl">
                    <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-text-light dark:text-text-dark text-sm font-semibold rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600">Cancel</button>
                    <button type="submit" className="px-4 py-2 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary/90">Save</button>
                </div>
            </form>
        </div>
    );
};


export default DashboardPage;
