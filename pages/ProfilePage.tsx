
import React, { useState } from 'react';
import { NavigationFunction, Page } from '../types';
import Icon from '../components/Icon';
import Header from '../components/Header';

interface ProfilePageProps {
  navigateTo: NavigationFunction;
  toggleDarkMode: () => void;
  handleSignOut: () => void;
}

const ProfilePage: React.FC<ProfilePageProps> = ({ navigateTo, toggleDarkMode, handleSignOut }) => {
    const [fullName, setFullName] = useState('John Doe');
    const [age, setAge] = useState('32');
    const [phone, setPhone] = useState('+1 (555) 123-4567');
    const [gender, setGender] = useState('Male');

    return (
        <div className="relative flex min-h-screen w-full flex-col">
            <Header navigateTo={navigateTo} toggleDarkMode={toggleDarkMode} activePage={Page.Profile} />
            <main className="flex h-full grow flex-col">
                <div className="flex flex-1 justify-center py-8 px-4 sm:px-8">
                    <div className="flex flex-col w-full max-w-7xl">
                        <div className="flex flex-wrap justify-between gap-3 p-4 mb-6">
                            <h1 className="text-4xl font-black leading-tight tracking-[-0.033em] min-w-72 text-text-light dark:text-text-dark">My Profile</h1>
                        </div>
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-1">
                                <div className="flex flex-col gap-6 rounded-xl shadow-sm bg-card-light dark:bg-card-dark p-6">
                                    <div className="flex flex-col items-center gap-4">
                                        <div className="relative group">
                                            <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-32" style={{ backgroundImage: `url("https://picsum.photos/id/64/200/200")` }}></div>
                                            <button className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                                                <Icon name="photo_camera" className="text-white" />
                                            </button>
                                        </div>
                                        <div className="text-center">
                                            <p className="text-lg font-bold leading-tight tracking-[-0.015em]">{fullName}</p>
                                            <p className="text-sm font-normal leading-normal text-subtext-light dark:text-subtext-dark">john.doe@example.com</p>
                                        </div>
                                    </div>
                                    <div className="flex flex-col gap-4">
                                        <label className="flex flex-col flex-1">
                                            <p className="text-sm font-medium leading-normal pb-2">Full Name</p>
                                            <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded text-text-light dark:text-text-dark focus:outline-0 focus:ring-2 focus:ring-primary-accent border-gray-200 dark:border-gray-700 bg-background-light dark:bg-background-dark h-12 placeholder:text-subtext-light dark:placeholder:text-subtext-dark p-3 text-base font-normal leading-normal" value={fullName} onChange={e => setFullName(e.target.value)} />
                                        </label>
                                        <label className="flex flex-col flex-1">
                                            <p className="text-sm font-medium leading-normal pb-2">Age</p>
                                            <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded text-text-light dark:text-text-dark focus:outline-0 focus:ring-2 focus:ring-primary-accent border-gray-200 dark:border-gray-700 bg-background-light dark:bg-background-dark h-12 placeholder:text-subtext-light dark:placeholder:text-subtext-dark p-3 text-base font-normal leading-normal" value={age} onChange={e => setAge(e.target.value)} />
                                        </label>
                                        <label className="flex flex-col flex-1">
                                            <p className="text-sm font-medium leading-normal pb-2">Phone Number</p>
                                            <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded text-text-light dark:text-text-dark focus:outline-0 focus:ring-2 focus:ring-primary-accent border-gray-200 dark:border-gray-700 bg-background-light dark:bg-background-dark h-12 placeholder:text-subtext-light dark:placeholder:text-subtext-dark p-3 text-base font-normal leading-normal" value={phone} onChange={e => setPhone(e.target.value)} />
                                        </label>
                                        <label className="flex flex-col flex-1">
                                            <p className="text-sm font-medium leading-normal pb-2">Gender</p>
                                            <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded text-text-light dark:text-text-dark focus:outline-0 focus:ring-2 focus:ring-primary-accent border-gray-200 dark:border-gray-700 bg-background-light dark:bg-background-dark h-12 placeholder:text-subtext-light dark:placeholder:text-subtext-dark p-3 text-base font-normal leading-normal" value={gender} onChange={e => setGender(e.target.value)} />
                                        </label>
                                    </div>
                                    <button className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded h-11 px-4 bg-primary-accent text-text-light text-base font-medium leading-normal hover:bg-opacity-80 transition-colors">
                                        <span className="truncate">Save Changes</span>
                                    </button>
                                     <button onClick={handleSignOut} className="flex w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded h-11 px-4 bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-300 text-base font-medium leading-normal hover:bg-red-200 dark:hover:bg-red-900/60 transition-colors">
                                        <Icon name="logout" />
                                        <span className="truncate">Sign Out</span>
                                    </button>
                                </div>
                            </div>
                            <div className="lg:col-span-2">
                                <div className="flex flex-col gap-6">
                                    <div className="flex flex-wrap items-center justify-between gap-4">
                                        <h2 className="text-2xl font-bold">My Financial Goals</h2>
                                        <button className="flex min-w-[84px] cursor-pointer items-center justify-center gap-2 overflow-hidden rounded h-11 px-5 bg-primary-accent text-text-light text-base font-medium leading-normal hover:bg-opacity-80 transition-colors">
                                            <Icon name="add" style={{ fontSize: '20px' }} />
                                            <span className="truncate">Add New Goal</span>
                                        </button>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <GoalCard icon="directions_car" title="New Car Down Payment" current="$1,500" total="$5,000" percentage={30} color="primary" />
                                        <GoalCard icon="home" title="Save for a House" current="$78,200" total="$150,000" percentage={52} color="secondary" />
                                        <GoalCard icon="school" title="Pay Off Student Loan" current="$18,000" total="$25,000" percentage={72} color="primary" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <footer className="w-full py-4 mt-8 bg-background-light dark:bg-background-dark border-t border-gray-200/50 dark:border-gray-700/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-8">
                    <p className="text-center text-sm text-subtext-light dark:text-subtext-dark font-medium tracking-wider">Balance. Track. Grow.</p>
                </div>
            </footer>
        </div>
    );
};

const GoalCard: React.FC<{ icon: string; title: string; current: string; total: string; percentage: number; color: 'primary' | 'secondary' }> = ({ icon, title, current, total, percentage, color }) => {
    const colorClasses = color === 'primary' 
        ? "bg-primary-accent/20 text-primary-accent" 
        : "bg-secondary-accent/20 text-secondary-accent";
    const progressBg = color === 'primary' ? "bg-primary-accent" : "bg-secondary-accent";

    return (
        <div className="flex flex-col items-stretch justify-start rounded-xl shadow-sm bg-card-light dark:bg-card-dark p-5">
            <div className="flex items-start gap-4 mb-4">
                <div className={`flex items-center justify-center size-12 rounded-lg ${colorClasses}`}>
                    <Icon name={icon} />
                </div>
                <div className="flex-grow">
                    <p className="text-lg font-bold leading-tight tracking-[-0.015em]">{title}</p>
                    <p className="text-sm font-normal text-subtext-light dark:text-subtext-dark">{current} / {total}</p>
                </div>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                <div className={`${progressBg} h-2.5 rounded-full`} style={{ width: `${percentage}%` }}></div>
            </div>
        </div>
    );
};


export default ProfilePage;