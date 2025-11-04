import React from 'react';
import { ArrowLeft, ChevronRight } from 'lucide-react';

interface SettingsPageProps {
    onBack: () => void;
    onFeedbackClick: () => void;
}

const SettingsItem: React.FC<{ label: string, onClick?: () => void }> = ({ label, onClick }) => (
    <div 
        className={`flex items-center justify-between bg-white px-4 py-3.5 border-b border-gray-100 ${onClick ? 'cursor-pointer hover:bg-gray-50' : ''} transition-colors`}
        onClick={onClick}
        role={onClick ? 'button' : 'listitem'}
    >
        <span className="text-gray-800 text-base">{label}</span>
        <ChevronRight className="text-gray-300" size={20} />
    </div>
);

export const SettingsPage: React.FC<SettingsPageProps> = ({ onBack, onFeedbackClick }) => {
    return (
        <div className="h-full w-full bg-gray-50 flex flex-col font-sans">
            <header className="flex-shrink-0 flex items-center p-4 border-b border-gray-200 bg-white sticky top-0 z-10">
                <button onClick={onBack} className="p-2 -ml-2" aria-label="Go back">
                    <ArrowLeft className="text-gray-700" size={24}/>
                </button>
                <h1 className="text-xl font-semibold text-gray-800 absolute left-1/2 -translate-x-1/2">
                    Setting
                </h1>
            </header>
            <main className="flex-1 overflow-y-auto">
                <div className="mt-2.5">
                    <SettingsItem label="Message notification" />
                    <SettingsItem label="Bind account" />
                    <SettingsItem label="Language settings" />
                </div>
                <div className="mt-2.5">
                    <SettingsItem label="About Farhan party" />
                    <SettingsItem label="Official Management" onClick={onFeedbackClick} />
                    <SettingsItem label="Blacklist" />
                    <SettingsItem label="Privacy statement" />
                </div>
                <div className="mt-5 px-4">
                    <button className="w-full bg-white text-red-500 py-3 rounded-lg text-base font-medium hover:bg-red-50 transition-colors shadow-sm border border-gray-100">
                        Sign out
                    </button>
                </div>
            </main>
        </div>
    );
};