
import React from 'react';
import type { Post } from '../types';
import { Eye } from 'lucide-react';

interface PostCardProps {
    post: Post;
}

export const PostCard: React.FC<PostCardProps> = ({ post }) => {
    return (
        <div className="flex flex-col gap-2">
            <div className="relative w-full overflow-hidden rounded-xl shadow-sm group">
                <img src={post.imageUrl} alt={post.user.name} className="w-full h-auto object-cover aspect-[3/4] transition-transform duration-300 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                
                <div className="absolute top-2 right-2 bg-black/40 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1 backdrop-blur-sm">
                    <Eye className="w-3 h-3"/>
                    <span>{post.views}k</span>
                </div>

                <div className="absolute bottom-2 left-2 flex items-center gap-2">
                    <img src={post.user.avatarUrl} alt={post.user.name} className="w-6 h-6 rounded-full border-2 border-white/80"/>
                    <span className="text-white text-sm font-semibold truncate drop-shadow-md">{post.user.name}</span>
                </div>
            </div>
            <div className="flex items-center gap-2 px-1">
                <span className="text-lg">{post.user.flag}</span>
                <span className="text-gray-700 text-sm font-medium truncate">{post.user.username}</span>
            </div>
        </div>
    );
};
