import React, { useState } from 'react';
import { Search, X, User, Users } from 'lucide-react';
import type { UserProfile } from '../types';

interface SearchModalProps {
    onClose: () => void;
    onSearch: (id: string) => void;
    searchResult: UserProfile | null | undefined;
}

export const SearchModal: React.FC<SearchModalProps> = ({ onClose, onSearch, searchResult }) => {
    const [searchInput, setSearchInput] = useState('');

    const handleSearch = () => {
        if (searchInput.trim()) {
            onSearch(searchInput.trim());
        }
    };

    const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === 'Enter') {
            handleSearch();
        }
    };

    return (
        <div 
            className="fixed inset-0 bg-black/70 z-50 flex items-start justify-center p-4 pt-24 backdrop-blur-sm animate-fade-in" 
            onClick={onClose}
        >
            <div 
                className="bg-gray-800 rounded-xl w-full max-w-sm text-white border border-white/20 shadow-2xl" 
                onClick={(e) => e.stopPropagation()}
            >
                <div className="p-4 border-b border-gray-700 flex items-center justify-between">
                     <h2 className="text-xl font-bold">Search User</h2>
                     <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-700 transition-colors">
                        <X size={20} />
                     </button>
                </div>
                
                <div className="p-4">
                    <div className="flex items-center space-x-2">
                        <input
                            type="text"
                            value={searchInput}
                            onChange={(e) => setSearchInput(e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder="Enter User ID"
                            className="flex-grow bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white focus:ring-yellow-500 focus:border-yellow-500 transition"
                            aria-label="User ID"
                            autoFocus
                        />
                        <button 
                            onClick={handleSearch}
                            className="p-2 rounded-md bg-yellow-500 text-black font-bold hover:bg-yellow-400 transition-colors"
                            aria-label="Search"
                        >
                            <Search size={20} />
                        </button>
                    </div>

                    <div className="mt-6 min-h-[120px]">
                        {searchResult === undefined && (
                            <div className="text-center text-gray-400 pt-8">
                                <p>Enter a user's ID to find their profile.</p>
                            </div>
                        )}
                        {searchResult === null && (
                             <div className="text-center text-red-400 pt-8">
                                <p>User not found.</p>
                            </div>
                        )}
                        {searchResult && (
                            <div className="bg-gray-700/50 rounded-lg p-4 flex items-center space-x-4 animate-fade-in">
                                <img src={searchResult.avatarUrl} alt={searchResult.username} className="w-16 h-16 rounded-full border-2 border-yellow-400" />
                                <div className="flex-grow">
                                    <h3 className="font-bold text-lg">{searchResult.username}</h3>
                                    <p className="text-sm text-gray-300">ID: {searchResult.id}</p>
                                    <div className="flex items-center space-x-4 mt-1 text-xs text-gray-400">
                                        <div className="flex items-center space-x-1">
                                            <User size={14} />
                                            <span>{searchResult.following} Following</span>
                                        </div>
                                         <div className="flex items-center space-x-1">
                                            <Users size={14} />
                                            <span>{searchResult.followers} Fans</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};
