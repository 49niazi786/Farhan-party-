import React, { useState, useRef, useEffect } from 'react';

interface MinimizedRoomProps {
    avatarUrl: string;
    onClick: () => void;
}

export const MinimizedRoom: React.FC<MinimizedRoomProps> = ({ avatarUrl, onClick }) => {
    const [position, setPosition] = useState({ x: window.innerWidth - 80, y: (window.innerHeight / 2) - 32 });
    const isDragging = useRef(false);
    const dragStart = useRef({ x: 0, y: 0 });
    const wasDragged = useRef(false);

    const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
        isDragging.current = true;
        wasDragged.current = false; // Reset drag status on new mousedown
        dragStart.current = {
            x: e.clientX - position.x,
            y: e.clientY - position.y,
        };
        // Prevent text selection while dragging
        e.preventDefault();
    };

    const handleMouseMove = (e: MouseEvent) => {
        if (!isDragging.current) return;
        wasDragged.current = true; // Mark as dragged
        let newX = e.clientX - dragStart.current.x;
        let newY = e.clientY - dragStart.current.y;
        
        // Clamp position to be within viewport
        const clamp = (val: number, min: number, max: number) => Math.min(Math.max(val, min), max);
        newX = clamp(newX, 0, window.innerWidth - 64); // 64 is width of the component
        newY = clamp(newY, 0, window.innerHeight - 64); // 64 is height

        setPosition({ x: newX, y: newY });
    };

    const handleMouseUp = () => {
        isDragging.current = false;
    };

    const handleClick = () => {
        // Only trigger click if it wasn't a drag event
        if (!wasDragged.current) {
            onClick();
        }
    };

    useEffect(() => {
        if (isDragging.current) {
            window.addEventListener('mousemove', handleMouseMove);
            window.addEventListener('mouseup', handleMouseUp);
        }
        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
        };
    }, [isDragging.current]);


    return (
        <div
            className="fixed z-50 w-16 h-16 cursor-pointer"
            style={{
                left: `${position.x}px`,
                top: `${position.y}px`,
                touchAction: 'none'
            }}
            onMouseDown={handleMouseDown}
            onClick={handleClick}
        >
            <div className="relative w-full h-full">
                {/* Pulsing glow effect */}
                <div className="absolute inset-0 rounded-full animate-pulse-glow"></div>

                {/* Outer spinning ring - with gradient effect */}
                <div className="absolute inset-[-4px] animate-spin-slow">
                    <div className="w-full h-full rounded-full border-2 border-t-cyan-400 border-l-cyan-400/30 border-b-cyan-400/30 border-r-cyan-400/30" />
                </div>
                
                {/* Inner spinning ring - with gradient effect */}
                <div className="absolute inset-[-8px] animate-spin-reverse-slow">
                    <div className="w-full h-full rounded-full border-2 border-t-fuchsia-400 border-l-fuchsia-400/30 border-b-fuchsia-400/30 border-r-fuchsia-400/30" />
                </div>
                
                {/* Avatar image */}
                <div className="relative w-full h-full group transition-transform duration-200 hover:scale-110">
                    <img src={avatarUrl} alt="Minimized Room" className="w-full h-full object-cover rounded-full border-4 border-yellow-400 shadow-2xl" />
                    <div className="absolute inset-0 rounded-full bg-black/20 group-hover:bg-black/10 transition-colors"></div>
                </div>
            </div>
        </div>
    );
};