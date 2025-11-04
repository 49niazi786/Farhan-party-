import React, { useState, useRef } from 'react';
import { ChevronRight, Users, Medal, Store, BarChart2, ClipboardList, Sparkles, Edit, Gem, Settings, Headset, Heart, Copy, Check } from 'lucide-react';

interface ProfilePageProps {
    avatarUrl: string;
    setAvatarUrl: (url: string) => void;
    username: string;
    setUsername: (name: string) => void;
    onWalletClick: () => void;
    onSettingsClick: () => void;
}

const menuItems = [
    { icon: BarChart2, title: 'Data Center', color: 'bg-blue-100 text-blue-500', group: 1 },
    { icon: Medal, title: 'Medal of Honor', color: 'bg-yellow-100 text-yellow-500', group: 2 },
    { icon: ClipboardList, title: 'Task', color: 'bg-cyan-100 text-cyan-500', group: 2 },
    { icon: Gem, title: 'Level', color: 'bg-green-100 text-green-500', group: 2 },
    { icon: Store, title: 'Shop', color: 'bg-purple-100 text-purple-500', group: 2 },
    { icon: Sparkles, title: 'Dress up', color: 'bg-pink-100 text-pink-500', group: 2 },
    { icon: Users, title: 'Family', color: 'bg-indigo-100 text-indigo-500', group: 3 },
    { icon: Settings, title: 'Settings', color: 'bg-slate-100 text-slate-600', group: 4 },
    { icon: Headset, title: 'Customer Service', color: 'bg-orange-100 text-orange-500', group: 5 },
];

const StatItem = ({ value, label }: { value: string, label: string }) => (
    <div className="text-center text-gray-800">
        <p className="font-bold text-2xl">{value}</p>
        <p className="text-sm opacity-80">{label}</p>
    </div>
);

const MenuItem = ({item, isLast, onClick}: {item: typeof menuItems[0], isLast: boolean, onClick?: () => void}) => (
    <div 
        className={`flex items-center p-3 ${!isLast ? 'border-b border-gray-100' : ''} ${onClick ? 'cursor-pointer hover:bg-gray-50 transition-colors' : ''}`}
        onClick={onClick}
        role={onClick ? 'button' : undefined}
        tabIndex={onClick ? 0 : undefined}
        onKeyDown={onClick ? (e) => e.key === 'Enter' && onClick() : undefined}
    >
       <div className={`p-2 rounded-lg ${item.color}`}>
           <item.icon size={20} />
       </div>
       <span className="ml-4 font-medium text-gray-700">{item.title}</span>
       <ChevronRight className="ml-auto text-gray-300" />
   </div>
);

export const ProfilePage: React.FC<ProfilePageProps> = ({ avatarUrl, setAvatarUrl, username, setUsername, onWalletClick, onSettingsClick }) => {
    const [isEditingUsername, setIsEditingUsername] = useState(false);
    const [tempUsername, setTempUsername] = useState('');
    const [copied, setCopied] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const UID = '10063475';

    const handleAvatarClick = () => fileInputRef.current?.click();

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                if (e.target?.result) setAvatarUrl(e.target.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleStartEditingUsername = () => {
        setTempUsername(username);
        setIsEditingUsername(true);
    };
    
    const handleSaveUsername = () => {
        setUsername(tempUsername);
        setIsEditingUsername(false);
    };

    const handleCopyUid = () => {
        if (copied) return;
        navigator.clipboard.writeText(UID).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }).catch(err => {
            console.error('Could not copy UID:', err);
            alert('Failed to copy UID.');
        });
    };

    return (
        <div className="relative min-h-full bg-white text-gray-800 overflow-hidden">
            <div className="relative z-10 p-4 pt-6 space-y-4 pb-20">

                <div className="flex items-center space-x-4 pl-4">
                    <div className="relative group flex-shrink-0">
                        <img src={avatarUrl} alt="Profile" className="w-24 h-24 rounded-full border-4 border-gray-200 object-cover cursor-pointer" onClick={handleAvatarClick} />
                        <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity" onClick={handleAvatarClick} aria-label="Change profile picture">
                            <Edit size={24} className="text-white"/>
                        </div>
                         <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/*" aria-hidden="true" />
                    </div>
                    <div className="flex flex-col items-start flex-grow min-w-0">
                        <div className="flex items-center space-x-2 w-full">
                             {isEditingUsername ? (
                                <div className="flex items-center gap-2 w-full">
                                    <input 
                                        type="text" 
                                        value={tempUsername} 
                                        onChange={(e) => setTempUsername(e.target.value)} 
                                        className="font-bold text-lg text-gray-800 tracking-wider bg-gray-200 rounded-md px-2 py-1 flex-grow min-w-0" 
                                        autoFocus 
                                        onKeyDown={(e) => { if (e.key === 'Enter') handleSaveUsername() }}
                                        aria-label="Edit username" 
                                    />
                                    <button onClick={handleSaveUsername} className="px-4 py-1.5 rounded-md bg-green-500 text-white text-sm font-bold hover:bg-green-600 transition-colors flex-shrink-0" aria-label="Save username">
                                        Save
                                    </button>
                                </div>
                            ) : (
                                <>
                                    <h1 className="font-bold text-xl text-gray-900 tracking-wider truncate">
                                        {username}
                                    </h1>
                                    <button onClick={handleStartEditingUsername} className="p-1 rounded-full hover:bg-gray-200 transition-colors flex-shrink-0" aria-label="Edit username">
                                        <Edit size={16} className="text-gray-500" />
                                    </button>
                                </>
                            )}
                        </div>
                        <div className="flex items-center text-sm text-gray-500 mt-1 space-x-2">
                            <span>UID: {UID}</span>
                            <div className="relative flex items-center">
                                <button onClick={handleCopyUid} className="p-1 rounded-full hover:bg-gray-200 transition-colors" aria-label="Copy UID">
                                    {copied ? <Check size={16} className="text-green-500" /> : <Copy size={14} className="text-gray-500" />}
                                </button>
                                {copied && (
                                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-black/80 text-white text-xs rounded-md shadow-lg animate-fade-in whitespace-nowrap">
                                        Copied!
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                <div>
                    <div className="grid grid-cols-4 gap-2 pt-4 pb-2 items-center">
                        <StatItem value="0" label="Follow" />
                        <StatItem value="0" label="Fans" />
                        <StatItem value="0" label="Send" />
                        <StatItem value="0" label="Received" />
                    </div>
                </div>
                
                <div 
                    className="relative rounded-xl p-3 shadow-lg flex items-center justify-center text-yellow-900 bg-gradient-to-r from-yellow-400 to-amber-500 border-2 border-yellow-300 overflow-hidden cursor-pointer"
                    onClick={onWalletClick}
                >
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/fancy-deboss.png')] opacity-20"></div>
                    <img src="https://storage.googleapis.com/aistudio-hosting/coins-stack.png" alt="Coins icon" className="absolute left-0 w-28 h-auto -translate-y-2" />
                    <span className="text-4xl font-bold text-white" style={{textShadow: '2px 2px 4px rgba(0,0,0,0.5)'}}>Wallet</span>
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                    <div className="bg-gradient-to-br from-green-500 to-emerald-700 rounded-xl p-3 shadow-md flex items-center justify-between text-white border-2 border-green-400/50">
                        <div>
                            <h3 className="font-bold text-lg">VIP</h3>
                            <p className="text-xs opacity-80 font-bold">VIP1</p>
                        </div>
                        <img src="https://storage.googleapis.com/aistudio-hosting/vip-lion.png" alt="VIP icon" className="w-12 h-12 object-contain opacity-80" />
                    </div>
                     <div className="bg-gradient-to-br from-pink-500 to-rose-600 rounded-xl p-3 shadow-md flex items-center justify-between text-white border-2 border-pink-400/50">
                        <div>
                            <h3 className="font-bold text-lg">My Cp</h3>
                            <p className="text-xs opacity-80 font-bold">No Cp</p>
                        </div>
                        <Heart className="w-10 h-10 object-contain opacity-80" />
                    </div>
                </div>
                
                <div className="bg-white rounded-xl shadow-sm mt-4">
                    {menuItems.map((item, index) => {
                        const nextItem = menuItems[index + 1];
                        const isLastInGroup = !nextItem || nextItem.group !== item.group;
                        const isLast = index === menuItems.length - 1;
                        
                        let onClick;
                        if (item.title === 'Settings') onClick = onSettingsClick;

                        return (
                            <MenuItem 
                                key={item.title} 
                                item={item}
                                isLast={isLastInGroup || isLast}
                                onClick={onClick}
                            />
                        );
                    })}
                </div>
            </div>
        </div>
    );
};