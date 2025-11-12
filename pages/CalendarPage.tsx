
import React from 'react';
import { NavigationFunction, Page } from '../types';
import Icon from '../components/Icon';
import Header from '../components/Header';

interface CalendarPageProps {
  navigateTo: NavigationFunction;
  toggleDarkMode: () => void;
}

const CalendarPage: React.FC<CalendarPageProps> = ({ navigateTo, toggleDarkMode }) => {
  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const calendarDays = [
    { day: 29, isCurrentMonth: false }, { day: 30, isCurrentMonth: false },
    { day: 1, isCurrentMonth: true },
    { day: 2, isCurrentMonth: true, events: [{ title: 'Groceries', amount: -85.00, type: 'expense' }] },
    { day: 3, isCurrentMonth: true },
    { day: 4, isCurrentMonth: true, events: [{ title: 'Salary', amount: 2500.00, type: 'income' }] },
    { day: 5, isCurrentMonth: true, isToday: true },
    ...Array.from({ length: 31-5 }, (_, i) => ({ 
        day: i + 6, 
        isCurrentMonth: true,
        events: 
            i + 6 === 7 ? [{title: 'Coffee', amount: -5.50, type: 'expense'}] :
            i + 6 === 10 ? [{title: 'Stocks', amount: 500.00, type: 'investment'}] :
            i + 6 === 16 ? [{title: 'Gas', amount: -45.20, type: 'expense'}, {title: 'Freelance', amount: 300, type: 'income'}] : []
    })),
    { day: 1, isCurrentMonth: false }, { day: 2, isCurrentMonth: false }
  ];

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col">
        <Header navigateTo={navigateTo} toggleDarkMode={toggleDarkMode} activePage={Page.Calendar} />
      <main className="flex flex-col lg:flex-row gap-8 p-4 md:p-8">
        <div className="flex-grow">
          <div className="flex flex-wrap justify-between gap-4 mb-6">
            <div className="flex min-w-72 flex-col">
              <h1 className="text-slate-800 dark:text-slate-100 text-3xl font-black leading-tight tracking-[-0.033em]">Your Financial Journey</h1>
              <p className="text-slate-500 dark:text-slate-400 text-base font-normal leading-normal">A calendar view of your finances.</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 p-2 mb-4 bg-white dark:bg-card-dark rounded-lg shadow-sm">
            <div className="flex items-center gap-2">
              <button className="p-2 text-slate-600 dark:text-slate-300 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700"><Icon name="chevron_left" style={{ fontSize: '24px' }} /></button>
              <button className="p-2 text-slate-600 dark:text-slate-300 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700"><Icon name="chevron_right" style={{ fontSize: '24px' }} /></button>
              <button className="px-4 py-2 text-slate-700 dark:text-slate-200 text-sm font-semibold border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700">Today</button>
            </div>
            <p className="text-slate-800 dark:text-slate-100 text-lg font-bold leading-tight text-center flex-grow">October 2024</p>
             <div className="flex gap-4">
                <Checkbox label="Income" color="green" />
                <Checkbox label="Expenses" color="red" />
                <Checkbox label="Investments" color="purple" />
            </div>
          </div>
          <div className="grid grid-cols-7 bg-white dark:bg-card-dark rounded-lg shadow-sm overflow-hidden border border-gray-200 dark:border-gray-700">
            {daysOfWeek.map(day => (
              <p key={day} className="text-slate-600 dark:text-slate-400 text-sm font-bold leading-normal text-center h-12 flex items-center justify-center border-b border-r border-gray-200 dark:border-gray-700 last:border-r-0">{day}</p>
            ))}
            {calendarDays.map((day, index) => <CalendarDay key={index} {...day} />)}
          </div>
        </div>
        <aside className="w-full lg:w-80 flex-shrink-0">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm space-y-6 sticky top-24">
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">Monthly Summary</h3>
            <SummaryItem label="Total Income" amount="$2,800.00" color="green" />
            <SummaryItem label="Total Expenses" amount="$135.70" color="red" />
            <SummaryItem label="Total Investments" amount="$500.00" color="purple" />
            <SummaryItem label="Net Balance" amount="$2,164.30" color="slate" isBold={true}/>
            <hr className="border-gray-200 dark:border-gray-700" />
            <div>
              <h4 className="text-md font-bold text-slate-800 dark:text-slate-100 mb-2">AI Insight</h4>
              <div className="flex items-start gap-3 bg-primary/10 dark:bg-primary/20 p-4 rounded-lg">
                <Icon name="lightbulb" className="text-primary mt-1" style={{ fontSize: '20px' }} />
                <p className="text-sm text-slate-600 dark:text-slate-300">You've spent 20% more on dining out this month compared to last. Consider cooking at home to save more!</p>
              </div>
            </div>
            <button onClick={() => navigateTo(Page.Wallet)} className="w-full flex items-center justify-center gap-2 px-5 py-3 bg-primary text-white text-base font-bold rounded-lg shadow-md hover:bg-primary/90 transition-colors">
              <Icon name="add" style={{ fontSize: '24px' }} />
              <span>Add Transaction</span>
            </button>
          </div>
        </aside>
      </main>
    </div>
  );
};

const Checkbox: React.FC<{label: string, color: 'green'|'red'|'purple'}> = ({label, color}) => {
    const colorClasses = {
        green: 'bg-green-200 text-green-500 border-green-300 focus:ring-green-500',
        red: 'bg-red-200 text-red-400 border-red-300 focus:ring-red-500',
        purple: 'bg-purple-200 text-purple-400 border-purple-300 focus:ring-purple-500'
    }
    return (
        <div className="flex items-center gap-2">
            <input defaultChecked className={`form-checkbox h-4 w-4 rounded ${colorClasses[color]}`} id={`${label}-toggle`} type="checkbox"/>
            <label className="text-sm text-slate-600 dark:text-slate-300" htmlFor={`${label}-toggle`}>{label}</label>
        </div>
    )
}

interface CalendarEvent {
    title: string;
    amount: number;
    type: 'income' | 'expense' | 'investment';
}

const CalendarDay: React.FC<{day: number, isCurrentMonth: boolean, isToday?: boolean, events?: CalendarEvent[]}> = ({ day, isCurrentMonth, isToday, events = [] }) => {
    const textColor = isCurrentMonth ? 'text-slate-800 dark:text-slate-200' : 'text-slate-400 dark:text-slate-500';
    const todayBg = isToday ? 'bg-primary/10' : '';
    return (
        <div className={`h-32 p-2 border-b border-r border-gray-200 dark:border-gray-700 last-of-type:border-r-0 ${todayBg}`}>
            <span className={`text-sm ${textColor}`}>{day}</span>
            <div className="mt-1 space-y-1">
                {events.map((event, index) => <EventPill key={index} {...event} />)}
            </div>
        </div>
    );
};

const EventPill: React.FC<CalendarEvent> = ({title, amount, type}) => {
    const colorClasses = {
        income: 'bg-green-100 text-green-800',
        expense: 'bg-red-100 text-red-800',
        investment: 'bg-purple-100 text-purple-800'
    };
    const formattedAmount = amount > 1000 ? `${(amount/1000).toFixed(1)}k` : amount.toFixed(2);
    const sign = amount > 0 ? '+' : '-';
    return (
        <div className={`px-2 py-0.5 text-xs font-semibold rounded-full truncate ${colorClasses[type]}`} title={`${title}: ${sign}$${Math.abs(amount).toFixed(2)}`}>
            {sign}${Math.abs(parseFloat(formattedAmount))} {title}
        </div>
    );
}

const SummaryItem: React.FC<{label: string, amount: string, color: 'green' | 'red' | 'purple' | 'slate', isBold?: boolean}> = ({label, amount, color, isBold}) => {
     const colorClasses = {
        green: 'text-green-500 dark:text-green-400',
        red: 'text-red-500 dark:text-red-400',
        purple: 'text-purple-500 dark:text-purple-400',
        slate: 'text-slate-700 dark:text-slate-200'
    };
    return (
         <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
            <p className={`text-2xl ${isBold ? 'font-bold' : ''} ${colorClasses[color]}`}>{amount}</p>
        </div>
    )
}

export default CalendarPage;
