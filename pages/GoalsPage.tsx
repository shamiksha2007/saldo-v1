
import React, { useState } from 'react';
import { NavigationFunction, Page, Goal, formatCurrency } from '../types';
import Icon from '../components/Icon';
import Header from '../components/Header';

interface GoalsPageProps {
  navigateTo: NavigationFunction;
  toggleDarkMode: () => void;
  goals: Goal[];
  onAddGoal: (goal: Omit<Goal, 'id' | 'created_at' | 'user_id' | 'current_amount'>) => Promise<void>;
  onDeleteGoal: (id: string) => Promise<void>;
  onContributeToGoal: (goalId: string, amount: number) => Promise<void>;
}

const investmentIdeas = [
    { title: "High-Yield Savings Account", detail: "Potential Return: 4-5% APY" },
    { title: "S&P 500 Index Funds", detail: "Avg. Return: ~10% annually" },
    { title: "Consider a Robo-Advisor", detail: "Diversified, automated investing" },
];

const AddGoalForm: React.FC<{ onAddGoal: GoalsPageProps['onAddGoal'], onCancel: () => void }> = ({ onAddGoal, onCancel }) => {
    const [title, setTitle] = useState('');
    const [totalAmount, setTotalAmount] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (title && totalAmount && !isNaN(parseFloat(totalAmount))) {
            onAddGoal({
                title,
                total_amount: parseFloat(totalAmount)
            });
            onCancel(); // Close form on submit
        }
    };
    
    return (
        <form onSubmit={handleSubmit} className="flex flex-col items-center justify-center p-10 border-2 border-dashed border-primary/50 dark:border-primary/50 bg-primary/5 dark:bg-primary/10 rounded-xl text-center">
            <Icon name="rocket_launch" className="text-5xl text-primary mb-4" />
            <h3 className="text-lg font-bold text-text-light dark:text-text-dark">Start a New Goal</h3>
            <div className="w-full max-w-xs space-y-4 mt-4">
                <input
                    type="text"
                    placeholder="Goal Title (e.g., Vacation to Japan)"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="form-input text-center w-full rounded-md border-border-light bg-background-light dark:border-border-dark dark:bg-background-dark focus:border-primary focus:ring focus:ring-primary/50 text-text-light dark:text-text-dark"
                    required
                />
                <input
                    type="number"
                    placeholder="Total Amount (₹)"
                    value={totalAmount}
                    onChange={(e) => setTotalAmount(e.target.value)}
                    className="form-input text-center w-full rounded-md border-border-light bg-background-light dark:border-border-dark dark:bg-background-dark focus:border-primary focus:ring focus:ring-primary/50 text-text-light dark:text-text-dark"
                    required
                />
            </div>
            <div className="flex gap-4 mt-6">
                 <button type="button" onClick={onCancel} className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 px-5 bg-gray-200 dark:bg-gray-600 text-text-light dark:text-text-dark text-sm font-bold">
                    Cancel
                </button>
                <button type="submit" className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 px-5 bg-primary text-white gap-2 text-sm font-bold">
                    <Icon name="add" className="text-lg" />
                    <span className="truncate">Create Goal</span>
                </button>
            </div>
        </form>
    );
};

const GoalsPage: React.FC<GoalsPageProps> = ({ navigateTo, toggleDarkMode, goals, onAddGoal, onDeleteGoal, onContributeToGoal }) => {
    const [showAddForm, setShowAddForm] = useState(false);
    const [contributionGoal, setContributionGoal] = useState<Goal | null>(null);


    return (
        <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
             <Header navigateTo={navigateTo} toggleDarkMode={toggleDarkMode} activePage={Page.Goals} />
            <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
                <div className="flex flex-wrap justify-between items-start gap-4 mb-8">
                    <div className="flex flex-col gap-2">
                        <h1 className="text-text-light dark:text-text-dark text-4xl font-black leading-tight tracking-[-0.033em]">Your Financial Goals</h1>
                        <p className="text-gray-500 dark:text-gray-400 text-base font-normal leading-normal">Track your progress and get closer to your dreams.</p>
                    </div>
                    {!showAddForm && (
                        <button onClick={() => setShowAddForm(true)} className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-12 px-6 bg-primary text-white gap-2 text-base font-bold leading-normal tracking-[0.015em] shadow-sm hover:opacity-90 transition-opacity">
                            <Icon name="add_circle" />
                            <span className="truncate">Add New Goal</span>
                        </button>
                    )}
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 flex flex-col gap-6">
                        {goals.map(goal => <GoalCard key={goal.id} onDelete={onDeleteGoal} onContribute={setContributionGoal} {...goal} />)}
                        {showAddForm ? <AddGoalForm onAddGoal={onAddGoal} onCancel={() => setShowAddForm(false)} /> : (
                            goals.length === 0 && (
                                <div className="flex flex-col items-center justify-center p-10 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl text-center">
                                    <Icon name="flag" className="text-5xl text-gray-400 dark:text-gray-500 mb-4" />
                                    <h3 className="text-lg font-bold text-text-light dark:text-text-dark">No goals yet!</h3>
                                    <p className="text-gray-500 dark:text-gray-400 max-w-xs mt-1">Ready for your next financial adventure? Create a goal to start tracking your progress.</p>
                                    <button onClick={() => setShowAddForm(true)} className="flex mt-6 min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 px-5 bg-primary/20 dark:bg-primary/30 text-text-light dark:text-text-dark gap-2 text-sm font-bold leading-normal tracking-[0.015em] hover:bg-primary/30 dark:hover:bg-primary/40 transition-colors">
                                        <Icon name="add" className="text-lg" />
                                        <span className="truncate">Create Your First Goal</span>
                                    </button>
                                </div>
                            )
                        )}
                    </div>
                    <div className="lg:col-span-1">
                        <div className="sticky top-24 p-6 bg-primary-accent/10 dark:bg-primary/10 rounded-xl">
                            <div className="flex items-center gap-3 mb-4">
                                <Icon name="auto_awesome" className="text-primary text-2xl" />
                                <h3 className="text-lg font-bold text-text-light dark:text-text-dark">Investment Ideas</h3>
                            </div>
                            <p className="text-sm text-gray-600 dark:text-gray-300 mb-6">AI-powered ideas to help you reach your goals faster.</p>
                            <div className="flex flex-col gap-4">
                                {investmentIdeas.map((idea, index) => (
                                    <div key={index} className="p-4 bg-card-light dark:bg-card-dark/80 rounded-lg shadow-sm">
                                        <p className="font-bold text-sm">{idea.title}</p>
                                        <p className="text-xs text-primary font-medium mt-1">{idea.detail}</p>
                                        <a className="text-xs text-gray-500 dark:text-gray-400 mt-2 inline-block hover:underline" href="#">Learn More →</a>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
                 {contributionGoal && (
                    <ContributionModal
                        goal={contributionGoal}
                        onClose={() => setContributionGoal(null)}
                        onContribute={onContributeToGoal}
                    />
                )}
            </main>
        </div>
    );
};

interface GoalCardProps extends Goal {
    onDelete: (id: string) => void;
    onContribute: (goal: Goal) => void;
}

const GoalCard: React.FC<GoalCardProps> = ({ id, title, current_amount, total_amount, target_date, onDelete, onContribute, ...goal }) => {
    const percentage = total_amount > 0 ? Math.round((current_amount / total_amount) * 100) : 0;
    return (
        <div className="relative p-6 @container bg-card-light dark:bg-card-dark rounded-xl shadow-[0_4px_12px_rgba(0,0,0,0.05)] dark:shadow-[0_4px_12px_rgba(0,0,0,0.2)] group">
             <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => onDelete(id)} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-600"><Icon name="delete" className="text-lg" /></button>
            </div>
            <div className="flex flex-col items-stretch justify-start gap-4">
                <div className="flex w-full min-w-72 grow flex-col items-stretch justify-center gap-1">
                    <p className="text-gray-500 dark:text-gray-400 text-sm font-normal leading-normal">{formatCurrency(current_amount)} / {formatCurrency(total_amount)}</p>
                    <p className="text-text-light dark:text-text-dark text-xl font-bold leading-tight tracking-[-0.015em]">{title}</p>
                    {target_date && <p className="text-gray-500 dark:text-gray-400 text-sm font-normal leading-normal">Target Date: {target_date}</p>}
                </div>
                <div className="flex flex-col gap-2">
                    <div className="flex justify-between items-center"><p className="text-text-light dark:text-text-dark text-sm font-bold leading-normal">{percentage}%</p></div>
                    <div className="rounded-full bg-gray-200 dark:bg-gray-700 h-2.5">
                        <div className="h-2.5 rounded-full bg-primary" style={{ width: `${percentage}%` }}></div>
                    </div>
                </div>
                <div className="mt-2">
                    <button onClick={() => onContribute({id, title, current_amount, total_amount, target_date, ...goal})} className="w-full flex justify-center items-center gap-2 h-10 px-4 bg-primary/10 dark:bg-primary/20 text-primary font-semibold rounded-lg hover:bg-primary/20 dark:hover:bg-primary/30 transition-colors text-sm">
                        <Icon name="add" />
                        Add Funds
                    </button>
                </div>
            </div>
        </div>
    );
};

const ContributionModal: React.FC<{ goal: Goal, onClose: () => void, onContribute: (goalId: string, amount: number) => void }> = ({ goal, onClose, onContribute }) => {
    const [amount, setAmount] = useState('');
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const contributionAmount = parseFloat(amount);
        if(!isNaN(contributionAmount) && contributionAmount > 0) {
            onContribute(goal.id, contributionAmount);
            onClose();
        }
    }

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
            <form onSubmit={handleSubmit} className="bg-white dark:bg-card-dark rounded-xl shadow-2xl w-full max-w-sm" onClick={e => e.stopPropagation()}>
                <div className="p-6 border-b border-border-light dark:border-border-dark">
                    <h3 className="text-lg font-bold text-text-light dark:text-white">Contribute to Goal</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{goal.title}</p>
                </div>
                <div className="p-6 space-y-4">
                     <label className="flex flex-col">
                        <p className="pb-2 text-sm font-medium text-text-light dark:text-gray-300">Amount</p>
                        <input 
                            className="form-input h-12 w-full flex-1 resize-none overflow-hidden rounded-lg border-border-light bg-background-light p-3 text-sm text-text-light placeholder:text-gray-400 focus:border-primary focus:ring-2 focus:ring-primary/50 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:focus:border-primary" 
                            type="number" 
                            placeholder={formatCurrency(0)} 
                            value={amount} 
                            onChange={e => setAmount(e.target.value)} 
                            required 
                            autoFocus
                        />
                    </label>
                </div>
                <div className="p-4 flex justify-end gap-3 bg-gray-50 dark:bg-gray-800/50 border-t border-border-light dark:border-border-dark rounded-b-xl">
                    <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-text-light dark:text-text-dark text-sm font-semibold rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600">Cancel</button>
                    <button type="submit" className="px-4 py-2 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary/90">Add Funds</button>
                </div>
            </form>
        </div>
    );
};

export default GoalsPage;
