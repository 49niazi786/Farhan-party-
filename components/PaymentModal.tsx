import React from 'react';
import { CreditCard, Smartphone } from 'lucide-react';

interface PaymentModalProps {
    pkg: { coins: number; price: number; };
    onClose: () => void;
}

const handlePayment = (method: string, pkg: { price: number }) => {
    alert(`Proceeding to pay PKR ${pkg.price.toLocaleString()} with ${method}. This is a demo.`);
};

export const PaymentModal: React.FC<PaymentModalProps> = ({ pkg, onClose }) => {
    return (
        <div 
            className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 animate-fade-in"
            onClick={onClose}
        >
            <div 
                className="bg-white rounded-xl p-6 w-full max-w-sm text-gray-800 shadow-2xl"
                onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside the modal
            >
                <h2 className="text-2xl font-bold text-center mb-2">Confirm Purchase</h2>
                <p className="text-center text-gray-500 mb-6">You are purchasing <span className="font-bold text-yellow-600">{pkg.coins.toLocaleString()} coins</span> for <span className="font-bold text-green-600">PKR {pkg.price.toLocaleString()}</span>.</p>
                
                <div className="space-y-3">
                    <button 
                        onClick={() => {
                            handlePayment('Easypaisa', pkg);
                            onClose();
                        }}
                        className="w-full flex items-center justify-center p-3 rounded-lg bg-green-500 text-white font-bold text-lg hover:bg-green-600 transition-colors"
                    >
                        <Smartphone className="mr-3" /> Pay with Easypaisa
                    </button>
                     <button 
                        onClick={() => {
                            handlePayment('Credit Card', pkg);
                            onClose();
                        }}
                        className="w-full flex items-center justify-center p-3 rounded-lg bg-blue-500 text-white font-bold text-lg hover:bg-blue-600 transition-colors"
                    >
                        <CreditCard className="mr-3" /> Pay with Credit Card
                    </button>
                </div>

                <div className="mt-6 text-center">
                     <button 
                        onClick={onClose}
                        className="text-gray-500 hover:text-gray-700 font-semibold"
                    >
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    );
};