
import React from 'react';
import { Crown, Heart, Users } from 'lucide-react';

export const CategoryButtons: React.FC = () => {
    return (
        <div className="grid grid-cols-3 gap-3 my-4">
            <CategoryButton title="Ranking" gradient="from-amber-400 to-orange-500">
                <Crown className="h-8 w-8 text-white opacity-80" />
            </CategoryButton>
            <CategoryButton title="Family" gradient="from-sky-400 to-blue-500">
                <Users className="h-8 w-8 text-white opacity-80" />
            </CategoryButton>
            <CategoryButton title="CP" gradient="from-purple-400 to-indigo-500">
                <Heart className="h-8 w-8 text-white opacity-80" />
            </CategoryButton>
        </div>
    );
};


interface CategoryButtonProps {
    title: string;
    gradient: string;
    children: React.ReactNode;
}

const CategoryButton: React.FC<CategoryButtonProps> = ({ title, gradient, children }) => {
    return (
        <div className={`relative bg-gradient-to-br ${gradient} rounded-xl h-20 flex flex-col items-center justify-center text-white font-semibold shadow-md overflow-hidden`}>
             <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-white/10 rounded-full"></div>
            <div className="z-10 flex flex-col items-center justify-center">
                {children}
                <span>{title}</span>
            </div>
        </div>
    );
};
