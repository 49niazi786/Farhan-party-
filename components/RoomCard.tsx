import React from 'react';
import { User, Lock } from 'lucide-react';
import type { Room } from '../types';

interface RoomCardProps {
    room: Room;
    onClick: (room: Room) => void;
}

export const RoomCard: React.FC<RoomCardProps> = ({ room, onClick }) => {
    return (
        <div 
            className="relative aspect-[3/4] w-full rounded-xl overflow-hidden shadow-lg group cursor-pointer"
            onClick={() => onClick(room)}
            aria-label={`Join ${room.name}`}
            role="button"
        >
            <img src={room.bgUrl} alt={room.name} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>

            {/* Top Info */}
            <div className="absolute top-2 left-2 right-2 flex justify-between items-start">
                <div>
                    <h3 className="text-white font-bold text-md drop-shadow-md">{room.name}</h3>
                    <div className="flex items-center gap-1 mt-1">
                        {room.tags.map(tag => (
                            <span key={tag} className="text-xs bg-black/40 text-white px-2 py-0.5 rounded-full backdrop-blur-sm">{tag}</span>
                        ))}
                    </div>
                </div>
                <div className="flex items-center gap-1 bg-black/40 text-white text-xs px-2 py-1 rounded-full backdrop-blur-sm">
                    {room.isLocked && <Lock size={12} />}
                    {!room.isLocked && <User size={12} />}
                    <span>{room.participants}</span>
                </div>
            </div>

            {/* Bottom Info */}
            <div className="absolute bottom-2 left-2 flex items-center gap-2">
                <img src={room.ownerAvatar} alt={room.owner} className="w-6 h-6 rounded-full border-2 border-white/80"/>
                <span className="text-white text-sm font-semibold truncate drop-shadow-md">{room.owner}</span>
            </div>
        </div>
    );
}
