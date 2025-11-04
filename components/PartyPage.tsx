import React from 'react';
import { PromotionalBanners } from './PromotionalBanners';
import { CategoryButtons } from './CategoryButtons';
import { PostGrid } from './PostGrid';
import { RoomCard } from './RoomCard';
// FIX: Import Post type to be used in props
import type { Room, Post } from '../types';

interface PartyPageProps {
    rooms: Room[];
    onJoinRoom: (room: Room) => void;
    // FIX: Add posts to PartyPageProps to receive posts from App component
    posts: Post[];
    bannerUrls: string[];
}

export const PartyPage: React.FC<PartyPageProps> = ({ rooms, onJoinRoom, posts, bannerUrls }) => {
    return (
        <>
            <div className="px-4">
                <PromotionalBanners bannerUrls={bannerUrls} />
                <CategoryButtons />
                <h2 className="text-xl font-bold text-gray-800 mt-6 mb-2">Live Rooms</h2>
            </div>
            <div className="px-3 mt-2 mb-4">
                <div className="grid grid-cols-2 gap-3">
                    {rooms.map(room => (
                        <RoomCard key={room.id} room={room} onClick={onJoinRoom} />
                    ))}
                </div>
            </div>
             <div className="px-4">
                <h2 className="text-xl font-bold text-gray-800 mb-2">Popular</h2>
            </div>
            {/* FIX: Pass posts to PostGrid */}
            <PostGrid posts={posts} />
        </>
    );
};