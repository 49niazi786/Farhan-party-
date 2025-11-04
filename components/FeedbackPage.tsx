import React, { useState, useRef } from 'react';
import { ArrowLeft, UploadCloud, Key, CheckCircle } from 'lucide-react';

interface FeedbackPageProps {
    onBack: () => void;
    onBannerUpload: (url: string) => void;
}

export const FeedbackPage: React.FC<FeedbackPageProps> = ({ onBack, onBannerUpload }) => {
    const [isUnlocked, setIsUnlocked] = useState(false);
    const [passwordInput, setPasswordInput] = useState('');
    const [error, setError] = useState('');
    const [uploadSuccess, setUploadSuccess] = useState('');
    const bannerInputRef = useRef<HTMLInputElement>(null);
    const CORRECT_PASSWORD = '568568';

    const handlePasswordSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (passwordInput === CORRECT_PASSWORD) {
            setIsUnlocked(true);
            setError('');
        } else {
            setError('Incorrect password. Please try again.');
            setPasswordInput('');
        }
    };

    const handleBannerFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const files = event.target.files;
        if (files && files.length > 0) {
            let uploadedCount = 0;
            for (let i = 0; i < files.length; i++) {
                const file = files[i];
                const reader = new FileReader();
                reader.onload = (e) => {
                    if (e.target?.result) {
                        onBannerUpload(e.target.result as string);
                        uploadedCount++;
                        if (uploadedCount === files.length) {
                             setUploadSuccess(`${uploadedCount} banner(s) uploaded successfully!`);
                             setTimeout(() => setUploadSuccess(''), 3000);
                        }
                    }
                };
                reader.readAsDataURL(file);
            }
        }
    };
    
    const triggerFileInput = () => {
        bannerInputRef.current?.click();
    };

    return (
        <div className="h-full w-full bg-gray-50 flex flex-col font-sans">
            <header className="flex-shrink-0 flex items-center p-4 border-b border-gray-200 bg-white sticky top-0 z-10">
                <button onClick={onBack} className="p-2 -ml-2" aria-label="Go back">
                    <ArrowLeft className="text-gray-700" size={24}/>
                </button>
                <h1 className="text-xl font-semibold text-gray-800 absolute left-1/2 -translate-x-1/2">
                    Feedback
                </h1>
            </header>
            <main className="flex-1 overflow-y-auto flex items-center justify-center p-4">
                {isUnlocked ? (
                    <div className="text-center animate-fade-in w-full max-w-sm">
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">Admin Panel</h2>
                        <p className="text-gray-500 mb-8">Upload promotional banners for the party page.</p>
                        <input
                            type="file"
                            ref={bannerInputRef}
                            onChange={handleBannerFileChange}
                            className="hidden"
                            accept="image/*"
                            multiple
                            aria-hidden="true"
                        />
                        <button 
                            onClick={triggerFileInput}
                            className="w-full flex items-center justify-center gap-3 bg-teal-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-teal-600 transition-transform transform hover:scale-105 shadow-lg"
                        >
                            <UploadCloud size={24} />
                            Upload Banners
                        </button>
                        {uploadSuccess && (
                            <div className="mt-4 flex items-center justify-center gap-2 text-green-600 animate-fade-in">
                                <CheckCircle size={20} />
                                <p>{uploadSuccess}</p>
                            </div>
                        )}
                    </div>
                ) : (
                    <form onSubmit={handlePasswordSubmit} className="w-full max-w-xs text-center">
                        <Key size={48} className="mx-auto text-gray-400 mb-4" />
                        <h2 className="text-xl font-semibold text-gray-700 mb-2">Access Required</h2>
                        <p className="text-gray-500 mb-6">Please enter the password to continue.</p>
                        <input
                            type="password"
                            value={passwordInput}
                            onChange={(e) => setPasswordInput(e.target.value)}
                            className="w-full text-center bg-white border border-gray-300 rounded-md px-3 py-2 text-gray-800 focus:ring-teal-500 focus:border-teal-500 transition shadow-sm"
                            placeholder="Password"
                            aria-label="Password"
                        />
                         {error && (
                            <p className="text-red-500 text-sm mt-2">{error}</p>
                        )}
                        <button
                            type="submit"
                            className="mt-4 w-full bg-gray-800 text-white font-bold py-2.5 px-4 rounded-lg hover:bg-gray-700 transition-colors shadow-sm"
                        >
                            Unlock
                        </button>
                    </form>
                )}
            </main>
        </div>
    );
};