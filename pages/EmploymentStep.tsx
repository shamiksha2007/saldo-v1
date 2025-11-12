
import React, { useState } from 'react';
import { NavigationFunction, Page } from '../types';
import Icon from '../components/Icon';

interface EmploymentStepProps {
  navigateTo: NavigationFunction;
}

const employmentOptions = [
  { id: 'employed', icon: 'work', label: 'Employed' },
  { id: 'freelancer', icon: 'laptop_chromebook', label: 'Freelancer / Self-Employed' },
  { id: 'student', icon: 'school', label: 'Student' },
  { id: 'homemaker', icon: 'home', label: 'Home-maker' },
  { id: 'unemployed', icon: 'sentiment_dissatisfied', label: 'Unemployed' },
];

const EmploymentStep: React.FC<EmploymentStepProps> = ({ navigateTo }) => {
  const [selectedStatus, setSelectedStatus] = useState('employed');

  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center p-4">
      <div className="w-full max-w-lg space-y-8 py-10">
        <div className="flex flex-col gap-8">
          <div className="w-full px-4">
            <div className="flex flex-col gap-3">
              <div className="flex justify-between">
                <p className="text-text-light dark:text-slate-300 text-base font-medium leading-normal">Step 2 of 5</p>
              </div>
              <div className="h-2 rounded-full bg-primary/20">
                <div className="h-2 rounded-full bg-primary" style={{ width: '40%' }}></div>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center text-center">
            <p className="text-text-light dark:text-white text-4xl font-black leading-tight tracking-[-0.033em]">What's your current employment status?</p>
            <p className="text-subtext-light dark:text-primary/80 text-base font-normal leading-normal mt-3">This helps us tailor your financial insights.</p>
          </div>

          <fieldset className="flex flex-col gap-3 px-4">
            <legend className="sr-only">Employment Status</legend>
            {employmentOptions.map(option => (
              <div key={option.id} className="relative">
                <input
                  id={option.id}
                  type="radio"
                  name="employment-status"
                  value={option.id}
                  checked={selectedStatus === option.id}
                  onChange={() => setSelectedStatus(option.id)}
                  className="peer sr-only"
                />
                <label
                  htmlFor={option.id}
                  className="flex cursor-pointer items-center gap-4 rounded-xl border border-solid border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 p-4 transition-all hover:border-primary/50"
                >
                  <div className="radio-icon flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
                    <Icon name={option.icon} className="text-2xl" />
                  </div>
                  <div className="grow">
                    <p className="text-base font-medium text-text-light dark:text-white">{option.label}</p>
                  </div>
                  <Icon name="check_circle" className="ml-auto text-primary opacity-0 transition-opacity peer-checked:opacity-100" />
                </label>
              </div>
            ))}
          </fieldset>
          
          <div className="flex flex-col items-center gap-4 px-4 pt-4">
            <div className="w-full">
              <button onClick={() => navigateTo(Page.Dashboard)} className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl h-12 px-5 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-opacity-90 transition-colors">
                <span className="truncate">Continue</span>
              </button>
            </div>
            <div className="w-full">
              <button className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl h-12 px-5 bg-transparent text-subtext-light dark:text-primary/80 text-base font-bold leading-normal tracking-[0.015em] hover:bg-primary/10 transition-colors">
                <span className="truncate">Back</span>
              </button>
            </div>
            <p className="text-center text-sm font-normal leading-normal text-subtext-light dark:text-primary/60">Balance. Track. Grow.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmploymentStep;
