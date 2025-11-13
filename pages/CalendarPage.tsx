
import React, { useState, useMemo } from 'react';
import { NavigationFunction, Page, Transaction, formatCurrency } from '../types';
import Icon from '../components/Icon';
import Header from '../components/Header';

interface CalendarPageProps {
  navigateTo: NavigationFunction;
  toggleDarkMode: () => void;
  transactions: Transaction[];
}

const CalendarPage: React.FC<CalendarPageProps> = ({ navigateTo, toggleDarkMode, transactions }) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  
  const { calendarDays, monthName, year } = useMemo(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const monthName = currentDate.toLocaleString('default', { month: 'long' });

    const firstDayOfMonth = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();

    const days = [];
    // Previous month's days
    for (let i = firstDayOfMonth; i > 0; i--) {
        days.push({ day: daysInPrevMonth - i + 1, isCurrentMonth: false, date: new Date(year, month - 1, daysInPrevMonth - i + 1) });
    }
    // Current month's days
    for (let i = 1; i <= daysInMonth; i++) {
        days.push({ day: i, isCurrentMonth: true, date: new Date(year, month, i) });
    }
    // Next month's days
    const remainingCells = 42 - days.length; // 6 rows * 7 days
    for (let i = 1; i <= remainingCells; i++) {
        days.push({ day: i, isCurrentMonth: false, date: new Date(year, month + 1, i) });
    }

    return { calendarDays: days, monthName, year };
  }, [currentDate]);

  const transactionsByDate = useMemo(() => {
    const map = new Map<string, Transaction[]>();
    transactions.forEach(tx => {
        const dateKey = new Date(tx.date).toDateString();
        if (!map.has(dateKey)) {
            map.set(dateKey, []);
        }
        map.get(dateKey)?.push(tx);
    });
    return map;
  }, [transactions]);

  const monthlySummary = useMemo(() => {
    const summary = { income: 0, expenses: 0, investments: 0 };
    transactions.forEach(tx => {
      const txDate = new Date(tx.date);
      if (txDate.getFullYear() === currentDate.getFullYear() && txDate.getMonth() === currentDate.getMonth()){
        if (tx.type === 'income') summary.income += tx.amount;
        if (tx.type === 'expense') summary.expenses += tx.amount;
        if (tx.type === 'investment') summary.investments += tx.amount;
      }
    });
    return summary;
  }, [transactions, currentDate]);

  const changeMonth = (delta: number) => {
    setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() + delta, 1));
  };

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
              <button onClick={() => changeMonth(-1)} className="p-2 text-slate-600 dark:text-slate-300 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700"><Icon name="chevron_left" style={{ fontSize: '24px' }} /></button>
              <button onClick={() => changeMonth(1)} className="p-2 text-slate-600 dark:text-slate-300 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700"><Icon name="chevron_right" style={{ fontSize: '24px' }} /></button>
              <button onClick={() => setCurrentDate(new Date())} className="px-4 py-2 text-slate-700 dark:text-slate-200 text-sm font-semibold border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700">Today</button>
            </div>
            <p className="text-slate-800 dark:text-slate-100 text-lg font-bold leading-tight text-center flex-grow">{monthName} {year}</p>
          </div>
          <div className="grid grid-cols-7 bg-white dark:bg-card-dark rounded-lg shadow-sm overflow-hidden border border-gray-200 dark:border-gray-700">
            {daysOfWeek.map(day => (
              <p key={day} className="text-slate-600 dark:text-slate-400 text-sm font-bold leading-normal text-center h-12 flex items-center justify-center border-b border-r border-gray-200 dark:border-gray-700 last:border-r-0">{day}</p>
            ))}
            {calendarDays.map((dayInfo, index) => <CalendarDay key={index} day={dayInfo.day} date={dayInfo.date} isCurrentMonth={dayInfo.isCurrentMonth} events={transactionsByDate.get(dayInfo.date.toDateString()) || []} />)}
          </div>
        </div>
        <aside className="w-full lg:w-80 flex-shrink-0">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm space-y-6 sticky top-24">
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">Monthly Summary for {monthName}</h3>
            <SummaryItem label="Total Income" amount={formatCurrency(monthlySummary.income)} color="green" />
            <SummaryItem label="Total Expenses" amount={formatCurrency(monthlySummary.expenses)} color="red" />
            <SummaryItem label="Total Investments" amount={formatCurrency(monthlySummary.investments)} color="purple" />
            <SummaryItem label="Net Balance" amount={formatCurrency(monthlySummary.income - monthlySummary.expenses - monthlySummary.investments)} color="slate" isBold={true}/>
            <hr className="border-gray-200 dark:border-gray-700" />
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

const CalendarDay: React.FC<{day: number, date: Date, isCurrentMonth: boolean, events?: Transaction[]}> = ({ day, date, isCurrentMonth, events = [] }) => {
    const isToday = new Date().toDateString() === date.toDateString();
    const textColor = isCurrentMonth ? 'text-slate-800 dark:text-slate-200' : 'text-slate-400 dark:text-slate-500';
    const todayClasses = isToday ? 'bg-primary/10 relative' : '';
    return (
        <div className={`h-32 p-2 border-b border-r border-gray-200 dark:border-gray-700 overflow-y-auto ${todayClasses}`}>
            {isToday && <div className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full"></div>}
            <span className={`text-sm font-semibold ${textColor}`}>{day}</span>
            <div className="mt-1 space-y-1">
                {events.map((event) => <EventPill key={event.id} {...event} />)}
            </div>
        </div>
    );
};

const EventPill: React.FC<Transaction> = ({description, category, amount, type}) => {
    const colorClasses = {
        income: 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300',
        expense: 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300',
        investment: 'bg-purple-100 text-purple-800 dark:bg-purple-900/50 dark:text-purple-300'
    };
    const title = description || category;
    const sign = type === 'income' ? '+' : '-';
    return (
        <div className={`px-2 py-0.5 text-xs font-semibold rounded-full truncate ${colorClasses[type]}`} title={`${title}: ${sign}${formatCurrency(Math.abs(amount))}`}>
           {title}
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
    const textWeight = isBold ? 'font-bold' : 'font-medium';
    return (
         <div className="flex justify-between items-center">
            <p className={`text-sm ${textWeight} text-slate-600 dark:text-slate-300`}>{label}</p>
            <p className={`text-sm ${textWeight} ${colorClasses[color]}`}>{amount}</p>
         </div>
    );
};

export default CalendarPage;
