import React, { useState, useEffect } from 'react';

interface PromotionalBannersProps {
    bannerUrls: string[];
}

export const PromotionalBanners: React.FC<PromotionalBannersProps> = ({ bannerUrls }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        if (bannerUrls.length <= 1) return;

        const timer = setTimeout(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % bannerUrls.length);
        }, 3000); // 3 seconds

        return () => clearTimeout(timer);
    }, [currentIndex, bannerUrls.length]);

    if (!bannerUrls || bannerUrls.length === 0) {
        return null;
    }

    return (
        <div className="w-full overflow-hidden rounded-xl shadow-lg relative aspect-[3/1]">
            {bannerUrls.map((url, index) => (
                <img 
                    key={index}
                    src={url} 
                    alt={`Promotional Banner ${index + 1}`}
                    className="w-full h-full object-cover absolute top-0 left-0 transition-transform duration-700 ease-in-out"
                    style={{ transform: `translateX(${-(index - currentIndex) * 100}%)` }}
                />
            ))}
            {bannerUrls.length > 1 && (
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex space-x-2">
                    {bannerUrls.map((_, index) => (
                        <div 
                            key={index}
                            className={`w-2 h-2 rounded-full transition-colors duration-300 ${index === currentIndex ? 'bg-white' : 'bg-white/50'}`}
                        ></div>
                    ))}
                </div>
            )}
        </div>
    );
};