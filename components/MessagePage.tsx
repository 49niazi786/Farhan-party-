import React from 'react';
import { ArrowLeft, Bell } from 'lucide-react';

interface Message {
    id: number;
    avatarUrl: string;
    name: string;
    lastMessage: string;
    timestamp: string;
    unreadCount: number;
    isSystem?: boolean;
}

const mockMessages: Message[] = [
    { id: 5, avatarUrl: '', name: 'System Message', lastMessage: 'Welcome to Farhan Party! Enjoy your...', timestamp: '4/12/24', unreadCount: 1, isSystem: true },
    { id: 1, avatarUrl: 'https://picsum.photos/seed/msg1/64/64', name: 'Zeeshan', lastMessage: 'Hey, how are you?', timestamp: '10:45 AM', unreadCount: 2 },
    { id: 2, avatarUrl: 'https://picsum.photos/seed/msg2/64/64', name: 'Sanam', lastMessage: 'See you tomorrow!', timestamp: 'Yesterday', unreadCount: 0 },
    { id: 3, avatarUrl: 'https://picsum.photos/seed/msg3/64/64', name: 'Ali Khan', lastMessage: 'Thanks for the gift!', timestamp: '2d ago', unreadCount: 5 },
    { id: 4, avatarUrl: 'https://picsum.photos/seed/msg4/64/64', name: 'Aanya', lastMessage: 'Okay, sounds good.', timestamp: '4/15/24', unreadCount: 0 },
];

const MessageItem: React.FC<{ message: Message }> = ({ message }) => {
    if (message.isSystem) {
        return (
            <div className="flex items-center p-3 space-x-4 hover:bg-gray-50 cursor-pointer bg-slate-50">
                <div className="w-14 h-14 rounded-full bg-blue-500 flex items-center justify-center text-white flex-shrink-0">
                    <Bell size={28} />
                </div>
                <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-center">
                        <p className="font-semibold text-gray-800 truncate">{message.name}</p>
                        <p className="text-xs text-gray-400">{message.timestamp}</p>
                    </div>
                    <div className="flex justify-between items-start mt-1">
                        <p className="text-sm text-gray-500 truncate">{message.lastMessage}</p>
                        {message.unreadCount > 0 && (
                            <span className="bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                                {message.unreadCount}
                            </span>
                        )}
                    </div>
                </div>
            </div>
        );
    }
    
    return (
        <div className="flex items-center p-3 space-x-4 hover:bg-gray-50 cursor-pointer">
            <img src={message.avatarUrl} alt={message.name} className="w-14 h-14 rounded-full" />
            <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center">
                    <p className="font-semibold text-gray-800 truncate">{message.name}</p>
                    <p className="text-xs text-gray-400">{message.timestamp}</p>
                </div>
                <div className="flex justify-between items-start mt-1">
                    <p className="text-sm text-gray-500 truncate">{message.lastMessage}</p>
                    {message.unreadCount > 0 && (
                        <span className="bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                            {message.unreadCount}
                        </span>
                    )}
                </div>
            </div>
        </div>
    );
};

export const MessagePage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
     const sortedMessages = [...mockMessages].sort((a, b) => {
        if (a.isSystem) return -1;
        if (b.isSystem) return 1;
        return 0;
    });
    
    return (
        <div className="h-full w-full bg-white flex flex-col">
            <header className="flex-shrink-0 flex items-center p-4 border-b border-gray-200">
                <button onClick={onBack} className="p-2 -ml-2">
                    <ArrowLeft className="text-gray-700" />
                </button>
                <h1 className="text-xl font-bold text-gray-800 mx-auto">Messages</h1>
                <div className="w-8"></div> {/* Spacer to balance the back button */}
            </header>
            <main className="flex-1 overflow-y-auto pb-16">
                {sortedMessages.map((msg, index) => (
                    <div key={msg.id}>
                        <MessageItem message={msg} />
                        {index < sortedMessages.length - 1 && (
                            msg.isSystem
                                ? <hr className="border-gray-200" />
                                : <hr className="ml-20 border-gray-100" />
                        )}
                    </div>
                ))}
            </main>
        </div>
    );
};