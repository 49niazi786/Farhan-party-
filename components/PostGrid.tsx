import React from 'react';
import { PostCard } from './PostCard';
import type { Post } from '../types';

// FIX: Remove mockPosts to use data from props
interface PostGridProps {
    posts: Post[];
}

export const PostGrid: React.FC<PostGridProps> = ({ posts }) => {
    return (
        <div className="px-3">
             <div className="grid grid-cols-2 gap-3">
                {/* FIX: Map over posts from props */}
                {posts.map(post => (
                    <PostCard key={post.id} post={post} />
                ))}
            </div>
        </div>
    );
};
