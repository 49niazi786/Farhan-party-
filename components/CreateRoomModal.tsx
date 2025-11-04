import React, { useState, useRef } from 'react';
import { Edit } from 'lucide-react';

interface CreateRoomModalProps {
    onCancel: () => void;
    onCreate: (details: { name: string; avatar: string; announcement: string }) => void;
    initialAvatar: string;
    initialName: string;
}

export const CreateRoomModal: React.FC<CreateRoomModalProps> = ({ onCancel, onCreate, initialAvatar, initialName }) => {
    const [roomAvatar, setRoomAvatar] = useState(initialAvatar);
    const [roomName, setRoomName] = useState(`${initialName.replace(/<[^>]*>?/gm, '')}'s Room`);
    const [roomAnnouncement, setRoomAnnouncement] = useState('');
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                if (e.target?.result) {
                    setRoomAvatar(e.target.result as string);
                }
            };
            reader.readAsDataURL(file);
        }
    };
    
    const handleCreateClick = () => {
        if (roomName.trim()) {
            onCreate({
                name: roomName,
                avatar: roomAvatar,
                announcement: roomAnnouncement || 'Welcome to my room! Please be respectful and have fun.'
            });
        }
    };

    return (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in" onClick={onCancel}>
            <div className="bg-gray-800 rounded-xl p-6 w-full max-w-sm text-white border border-white/20 shadow-2xl" onClick={(e) => e.stopPropagation()}>
                <h2 className="text-xl font-bold text-center mb-4">Create Your Room</h2>
                
                <div className="flex justify-center mb-4">
                    <div className="relative group cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                        <img src={roomAvatar} alt="Room Avatar" className="w-24 h-24 rounded-full object-cover border-2 border-yellow-400"/>
                        <div className="absolute inset-0 bg-black/60 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <Edit size={24} className="text-white"/>
                        </div>
                    </div>
                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        className="hidden"
                        accept="image/*"
                        aria-label="Change room avatar"
                        aria-hidden="true"
                    />
                </div>

                <div className="mb-4">
                    <label htmlFor="roomNameInput" className="block text-sm font-medium text-gray-300 mb-1">Room Name</label>
                    <input
                        id="roomNameInput"
                        type="text"
                        value={roomName}
                        onChange={(e) => setRoomName(e.target.value)}
                        className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white focus:ring-yellow-500 focus:border-yellow-500 transition"
                        aria-label="Room name"
                        maxLength={25}
                    />
                </div>
                
                <div className="mb-6">
                    <label htmlFor="roomAnnouncementInput" className="block text-sm font-medium text-gray-300 mb-1">Room Announcement</label>
                    <textarea
                        id="roomAnnouncementInput"
                        value={roomAnnouncement}
                        onChange={(e) => setRoomAnnouncement(e.target.value)}
                        className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white focus:ring-yellow-500 focus:border-yellow-500 transition resize-none"
                        aria-label="Room announcement"
                        rows={3}
                        placeholder="Welcome to my room!"
                        maxLength={100}
                    />
                </div>
                
                <div className="flex justify-end space-x-3">
                    <button 
                        onClick={onCancel}
                        className="px-4 py-2 rounded-md bg-gray-600 hover:bg-gray-500 transition-colors"
                    >
                        Cancel
                    </button>
                    <button 
                        onClick={handleCreateClick}
                        disabled={!roomName.trim()}
                        className="px-4 py-2 rounded-md bg-yellow-500 text-black font-bold hover:bg-yellow-400 transition-colors disabled:bg-gray-500 disabled:cursor-not-allowed"
                    >
                        Create
                    </button>
                </div>
            </div>
        </div>
    );
};
