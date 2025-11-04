import React from 'react';
import { PartyPopper, Globe, MessageSquare, User } from 'lucide-react';

interface BottomNavProps {
    currentView: string;
    setCurrentView: (view: string) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentView, setCurrentView }) => {
    return (
        <div className="absolute bottom-0 left-0 right-0 h-16 z-20">
            {/* Background Image/Gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-sky-400 to-blue-500 overflow-hidden">
                 <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10"></div>
            </div>
            
            {/* Icons container */}
            <div className="relative h-full flex items-center justify-around text-white px-2">
                <NavItem icon={<PartyPopper size={28}/>} label="Party" onClick={() => setCurrentView('party')} active={currentView === 'party'} />
                <NavItem icon={<Globe size={28}/>} label="Discover" onClick={() => setCurrentView('home')} active={currentView === 'home'} />
                <NavItem 
                    icon={<MessageSquare size={28}/>}
                    label="Message" 
                    onClick={() => setCurrentView('msg')} 
                    active={currentView === 'msg'} 
                />
                <NavItem icon={<User size={28}/>} label="My" onClick={() => setCurrentView('profile')} active={currentView === 'profile'} />
            </div>
        </div>
    );
};


interface NavItemProps {
    icon: React.ReactNode;
    label: string;
    onClick: () => void;
    active: boolean;
}

const NavItem: React.FC<NavItemProps> = ({ icon, label, onClick, active }) => {
    const activeClasses = 'text-white scale-110 drop-shadow-md';
    const inactiveClasses = 'text-sky-100/80';
    
    return (
        <button onClick={onClick} className={`flex flex-col items-center justify-center hover:text-white transition-all duration-200 drop-shadow-lg w-16 text-center focus:outline-none ${active ? activeClasses : inactiveClasses}`}>
           {icon}
           <span className="text-xs mt-1 font-semibold">{label}</span>
        </button>
    );
};