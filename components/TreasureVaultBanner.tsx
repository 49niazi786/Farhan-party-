
import React from 'react';

export const TreasureVaultBanner: React.FC = () => {
    return (
        <div className="relative w-full h-32 bg-gradient-to-r from-yellow-400 to-amber-500 rounded-xl overflow-hidden shadow-lg flex items-center justify-center p-4">
             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/fancy-deboss.png')] opacity-10"></div>
            <div className="absolute -left-8 -bottom-8 w-24 h-24 bg-yellow-300/50 rounded-full blur-xl"></div>
            <div className="absolute -right-10 top-0 w-28 h-28 bg-amber-300/50 rounded-full blur-2xl"></div>
            <div className="z-10 text-center">
                <h2 className="text-3xl font-bold text-white text-shadow" style={{textShadow: '2px 2px 4px rgba(0,0,0,0.3)'}}>Treasure Vault</h2>
                <div className="flex justify-center mt-2 space-x-2">
                    <span className="text-yellow-200">💰</span>
                    <span className="text-yellow-200">💎</span>
                    <span className="text-yellow-200">🏆</span>
                </div>
            </div>
        </div>
    );
};
