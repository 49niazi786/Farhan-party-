import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import type { Room } from '../types';
import { RoomCard } from './RoomCard';

interface MePageProps {
    userRoom?: Room;
    onShowCreateRoomModal: () => void;
    onJoinRoom: (room: Room) => void;
}

export const MePage: React.FC<MePageProps> = ({ userRoom, onShowCreateRoomModal, onJoinRoom }) => {
    const [activeTab, setActiveTab] = useState('Following');

    return (
        <div className="px-4 pb-4 bg-gray-100 min-h-full">
            {userRoom ? (
                 <div className="my-4">
                     <h2 className="text-lg font-bold text-gray-800 mb-2">My Room</h2>
                     <div className="grid grid-cols-2">
                        <RoomCard room={userRoom} onClick={onJoinRoom} />
                     </div>
                 </div>
            ) : (
                <div 
                    className="bg-white rounded-xl p-4 flex items-center space-x-4 shadow-sm cursor-pointer mt-4"
                    onClick={onShowCreateRoomModal}
                >
                    <div className="bg-gray-100 rounded-lg w-14 h-14 flex items-center justify-center">
                        <Plus size={28} className="text-gray-500" />
                    </div>
                    <div>
                        <h2 className="font-bold text-lg text-gray-800">Create My Room</h2>
                        <p className="text-sm text-gray-500">Embark on Your Haza Journey!</p>
                    </div>
                </div>
            )}

            <div className="mt-6 flex items-center space-x-6 border-b border-gray-200">
                <Tab name="Following" activeTab={activeTab} setActiveTab={setActiveTab} />
                <Tab name="Recent" activeTab={activeTab} setActiveTab={setActiveTab} />
            </div>

            <div className="mt-16 flex flex-col items-center justify-center text-center">
                 <svg width="120" height="120" viewBox="0 0 100 100" className="opacity-50">
                    <defs>
                        <linearGradient id="boxGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" style={{stopColor: '#E0E7FF', stopOpacity:1}} />
                            <stop offset="100%" style={{stopColor: '#CFD8DC', stopOpacity:1}} />
                        </linearGradient>
                         <linearGradient id="boxTopGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" style={{stopColor: '#EEF2FF', stopOpacity:1}} />
                            <stop offset="100%" style={{stopColor: '#E0E7FF', stopOpacity:1}} />
                        </linearGradient>
                    </defs>
                    <path d="M 20 50 L 50 35 L 80 50 L 50 65 Z" fill="url(#boxTopGradient)" stroke="#B0BEC5" strokeWidth="1.5" />
                    <path d="M 20 50 L 20 75 L 50 90 L 50 65 Z" fill="url(#boxGradient)" stroke="#B0BEC5" strokeWidth="1.5" />
                    <path d="M 50 65 L 50 90 L 80 75 L 80 50 Z" fill="url(#boxGradient)" stroke="#B0BEC5" strokeWidth="1.5" />
                    <circle cx="15" cy="78" r="3" fill="#E0E7FF" />
                    <circle cx="20" cy="85" r="2" fill="#E0E7FF" />
                    <path d="M 75 25 Q 85 15, 95 20" stroke="#CFD8DC" strokeWidth="2" fill="none" strokeLinecap="round" />
                </svg>
                <p className="text-gray-400 mt-4">No data</p>
            </div>
        </div>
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
        <button onClick={() => setActiveTab(name)} className="relative pb-2 focus:outline-none">
            <span className={`text-lg font-bold transition-colors duration-300 ${isActive ? 'text-gray-800' : 'text-gray-400'}`}>
                {name}
            </span>
            {isActive && (
                <div className="absolute bottom-0 left-0 h-1 w-full bg-teal-400 rounded-full" />
            )}
        </button>
    );
};