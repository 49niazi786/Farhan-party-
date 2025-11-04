import React from 'react';
import { Search } from 'lucide-react';

interface HeaderProps {
    activeHeaderTab: string;
    setActiveHeaderTab: (tab: string) => void;
    onSearchClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ activeHeaderTab, setActiveHeaderTab, onSearchClick }) => {
    return (
        <header className="flex-shrink-0 text-white p-4 pt-8 flex items-center justify-between">
            <div className="flex items-center space-x-6">
                <Tab name="Me" activeTab={activeHeaderTab} setActiveTab={setActiveHeaderTab} />
                <Tab name="Popular" activeTab={activeHeaderTab} setActiveTab={setActiveHeaderTab} />
            </div>
            <div className="flex items-center space-x-4">
                <button onClick={onSearchClick} className="focus:outline-none" aria-label="Search users">
                    <Search className="h-6 w-6" />
                </button>
            </div>
        </header>
    );
};

interface TabProps {
    name: string;
    activeTab: string;
    setActiveTab: (name: string) => void;
}

const Tab: React.FC<TabProps> = ({ name, activeTab, setActiveTab }) => {
    const isActive = name === activeTab;
    return (
        <button onClick={() => setActiveTab(name)} className="relative focus:outline-none">
            <span className={`text-2xl font-bold transition-all duration-300 ${isActive ? 'text-white' : 'text-white/70'}`}>
                {name}
            </span>
            {isActive && (
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 h-1 w-8 bg-yellow-400 rounded-full" />
            )}
        </button>
    );
};
