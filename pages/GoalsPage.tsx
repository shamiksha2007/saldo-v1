
import React from 'react';
import { NavigationFunction, Page } from '../types';
import Icon from '../components/Icon';
import Header from '../components/Header';

interface GoalsPageProps {
  navigateTo: NavigationFunction;
  toggleDarkMode: () => void;
}

const goals = [
  { id: 1, title: 'Vacation to Japan', current: 2100, total: 5000, date: 'Dec 2025' },
  { id: 2, title: 'Emergency Fund', current: 8500, total: 10000, date: 'Ongoing' },
  { id: 3, title: 'Down Payment for House', current: 12500, total: 50000, date: 'June 2028' },
];

const investmentIdeas = [
    { title: "High-Yield Savings Account", detail: "Potential Return: 4-5% APY" },
    { title: "S&P 500 Index Funds", detail: "Avg. Return: ~10% annually" },
    { title: "Consider a Robo-Advisor", detail: "Diversified, automated investing" },
];


const GoalsPage: React.FC<GoalsPageProps> = ({ navigateTo, toggleDarkMode }) => {
    return (
        <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
             <Header navigateTo={navigateTo} toggleDarkMode={toggleDarkMode} activePage={Page.Goals} />
            <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
                <div className="flex flex-wrap justify-between items-start gap-4 mb-8">
                    <div className="flex flex-col gap-2">
                        <h1 className="text-text-light dark:text-text-dark text-4xl font-black leading-tight tracking-[-0.033em]">Your Financial Goals</h1>
                        <p className="text-gray-500 dark:text-gray-400 text-base font-normal leading-normal">Track your progress and get closer to your dreams.</p>
                    </div>
                    <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-12 px-6 bg-primary text-white gap-2 text-base font-bold leading-normal tracking-[0.015em] shadow-sm hover:opacity-90 transition-opacity">
                        <Icon name="add_circle" />
                        <span className="truncate">Add New Goal</span>
                    </button>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 flex flex-col gap-6">
                        {goals.map(goal => <GoalCard key={goal.id} {...goal} />)}
                        <div className="flex flex-col items-center justify-center p-10 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl text-center">
                            <Icon name="rocket_launch" className="text-5xl text-gray-400 dark:text-gray-500 mb-4" />
                            <h3 className="text-lg font-bold text-text-light dark:text-text-dark">Start a New Goal</h3>
                            <p className="text-gray-500 dark:text-gray-400 max-w-xs mt-1">Ready for your next financial adventure? Create a goal to start tracking your progress.</p>
                            <button className="flex mt-6 min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 px-5 bg-primary/20 dark:bg-primary/30 text-text-light dark:text-text-dark gap-2 text-sm font-bold leading-normal tracking-[0.015em] hover:bg-primary/30 dark:hover:bg-primary/40 transition-colors">
                                <Icon name="add" className="text-lg" />
                                <span className="truncate">Create Your First Goal</span>
                            </button>
                        </div>
                    </div>
                    <div className="lg:col-span-1">
                        <div className="sticky top-8 p-6 bg-accent-blue/20 dark:bg-accent-blue/10 rounded-xl">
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
            </main>
        </div>
    );
};

interface GoalCardProps {
    title: string;
    current: number;
    total: number;
    date: string;
}

const GoalCard: React.FC<GoalCardProps> = ({ title, current, total, date }) => {
    const percentage = Math.round((current / total) * 100);
    return (
        <div className="relative p-6 @container bg-card-light dark:bg-card-dark rounded-xl shadow-[0_4px_12px_rgba(0,0,0,0.05)] dark:shadow-[0_4px_12px_rgba(0,0,0,0.2)] group">
            <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-600"><Icon name="edit" className="text-lg" /></button>
                <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-600"><Icon name="delete" className="text-lg" /></button>
            </div>
            <div className="flex flex-col items-stretch justify-start gap-4">
                <div className="flex w-full min-w-72 grow flex-col items-stretch justify-center gap-1">
                    <p className="text-gray-500 dark:text-gray-400 text-sm font-normal leading-normal">${current.toLocaleString()} / ${total.toLocaleString()}</p>
                    <p className="text-text-light dark:text-text-dark text-xl font-bold leading-tight tracking-[-0.015em]">{title}</p>
                    <p className="text-gray-500 dark:text-gray-400 text-sm font-normal leading-normal">Target Date: {date}</p>
                </div>
                <div className="flex flex-col gap-2">
                    <div className="flex justify-between items-center"><p className="text-text-light dark:text-text-dark text-sm font-bold leading-normal">{percentage}%</p></div>
                    <div className="rounded-full bg-gray-200 dark:bg-gray-700 h-2.5">
                        <div className="h-2.5 rounded-full bg-primary" style={{ width: `${percentage}%` }}></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GoalsPage;
