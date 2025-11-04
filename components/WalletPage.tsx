import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { PaymentModal } from './PaymentModal';

interface CoinPackage {
    coins: number;
    price: number;
}

const coinPackages: CoinPackage[] = [
    { coins: 9500, price: 280 },
    { coins: 47500, price: 1400 },
    { coins: 190000, price: 5600 },
    { coins: 475000, price: 14000 },
    { coins: 950000, price: 28000 },
    { coins: 1520000, price: 44800 },
];

const CoinIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" fill="url(#gold_gradient)"/>
        <path d="M12 5.5L13.59 9.1L17.5 9.4L14.5 12.1L15.29 16L12 13.9L8.71 16L9.5 12.1L6.5 9.4L10.41 9.1L12 5.5Z" fill="#FBBF24"/>
        <defs>
            <linearGradient id="gold_gradient" x1="12" y1="2" x2="12" y2="22" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FDE047"/>
                <stop offset="1" stopColor="#F59E0B"/>
            </linearGradient>
        </defs>
    </svg>
);

const CoinPackageItem = ({ pkg, fullWidth = false, onClick }: { pkg: CoinPackage, fullWidth?: boolean, onClick: () => void }) => (
    <div className={`flex items-center justify-between p-3 rounded-lg bg-[#FFF7E6] border border-[#FBE6C3] shadow-sm ${fullWidth ? 'col-span-2' : ''}`}>
        <div className="flex items-center space-x-2">
            <CoinIcon />
            <span className="font-bold text-lg text-[#8C5A0C]">{pkg.coins.toLocaleString()}</span>
        </div>
        <button onClick={onClick} className="px-4 py-1.5 rounded-full bg-white border border-[#E4A951] text-[#E4A951] font-semibold text-sm">
            PKR {pkg.price.toLocaleString()}
        </button>
    </div>
);

export const WalletPage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [selectedPackage, setSelectedPackage] = useState<CoinPackage | null>(null);

    const handleSelectPackage = (pkg: CoinPackage) => {
        setSelectedPackage(pkg);
    };

    const handleCloseModal = () => {
        setSelectedPackage(null);
    };

    return (
        <div className="h-full w-full bg-[#FEFBF4] flex flex-col">
            <header className="flex-shrink-0 flex items-center p-4 border-b border-gray-200 bg-white">
                <button onClick={onBack} className="p-2 -ml-2">
                    <ArrowLeft className="text-gray-700" />
                </button>
                <h1 className="text-xl font-bold text-gray-800 mx-auto">Recharge</h1>
                <div className="w-8"></div> {/* Spacer to balance the back button */}
            </header>
            <main className="flex-1 overflow-y-auto p-4 space-y-3">
                <div className="grid grid-cols-2 gap-3">
                    <CoinPackageItem pkg={coinPackages[0]} onClick={() => handleSelectPackage(coinPackages[0])} />
                    <CoinPackageItem pkg={coinPackages[1]} onClick={() => handleSelectPackage(coinPackages[1])} />
                    <CoinPackageItem pkg={coinPackages[2]} onClick={() => handleSelectPackage(coinPackages[2])} />
                </div>
                <div className="space-y-3">
                    <CoinPackageItem pkg={coinPackages[3]} fullWidth onClick={() => handleSelectPackage(coinPackages[3])} />
                    <CoinPackageItem pkg={coinPackages[4]} fullWidth onClick={() => handleSelectPackage(coinPackages[4])} />
                    <CoinPackageItem pkg={coinPackages[5]} fullWidth onClick={() => handleSelectPackage(coinPackages[5])} />
                </div>
            </main>

            {selectedPackage && (
                <PaymentModal
                    pkg={selectedPackage}
                    onClose={handleCloseModal}
                />
            )}
        </div>
    );
};