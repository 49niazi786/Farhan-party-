import React, { useState, useRef, useEffect } from 'react';
import { Users, Settings, Power, Armchair, Volume2, MessageSquare, Gift, LayoutGrid, Edit, LogOut, ArrowDownLeft, Mic, MicOff } from 'lucide-react';
import type { Occupant, SeatState } from '../types';

const Sparkle = ({ top, left, size = 2 }: {top: number; left: number; size?: number}) => (
    <div 
        className="absolute bg-yellow-300/80 rounded-full animate-pulse" 
        style={{ 
            top: `${top}%`, 
            left: `${left}%`, 
            width: `${size}px`, 
            height: `${size}px`,
            boxShadow: '0 0 6px 2px rgba(253, 224, 71, 0.5)'
        }}
    />
);

const Seat: React.FC<{ 
    seatInfo: SeatState, 
    isHost?: boolean,
    onClick: () => void; 
}> = ({ seatInfo, isHost = false, onClick }) => {
    const size = isHost ? 'w-20 h-20' : 'w-16 h-16';
    const iconSize = isHost ? 32 : 24;
    const labelText = seatInfo.user ? seatInfo.user.username : (isHost ? 'Host Seat' : `No.${seatInfo.number}`);

    return (
        <div className="flex flex-col items-center justify-center space-y-1.5 cursor-pointer group" onClick={onClick}>
            <div className={`relative ${size} bg-black/20 rounded-full flex items-center justify-center border border-white/20 backdrop-blur-sm shadow-lg transition-transform duration-200 group-hover:scale-105`}>
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/10 to-transparent opacity-50"></div>
                 {seatInfo.user ? (
                    <>
                        <img src={seatInfo.user.avatarUrl} alt={seatInfo.user.username} className="w-full h-full object-cover rounded-full" />
                         {!seatInfo.user.isMuted && (
                             <div className="absolute bottom-0 right-0 bg-green-500 p-1 rounded-full border-2 border-gray-900 animate-pulse">
                                <Mic size={isHost ? 12 : 10} className="text-white" />
                            </div>
                        )}
                    </>
                ) : (
                    <Armchair size={iconSize} className="text-white/50 z-10" />
                )}
            </div>
             <span className="text-xs font-semibold text-white/80 truncate w-20 text-center"
                dangerouslySetInnerHTML={{ __html: labelText }}
             />
        </div>
    );
};

interface LiveChatRoomProps {
    onLeaveRoom: () => void;
    onMinimizeRoom: () => void;
    currentUserAvatar: string;
    currentUsername: string;
    roomAvatar: string;
    setRoomAvatar: (url: string) => void;
    roomName: string;
    setRoomName: (name: string) => void;
    roomAnnouncement: string;
    seats: SeatState[];
    setSeats: React.Dispatch<React.SetStateAction<SeatState[]>>;
    isMuted: boolean;
    setIsMuted: React.Dispatch<React.SetStateAction<boolean>>;
    mediaStream: MediaStream | null;
    setMediaStream: React.Dispatch<React.SetStateAction<MediaStream | null>>;
}

export const LiveChatRoom: React.FC<LiveChatRoomProps> = ({ 
    onLeaveRoom, 
    onMinimizeRoom,
    currentUserAvatar, 
    currentUsername,
    roomAvatar,
    setRoomAvatar,
    roomName,
    setRoomName,
    roomAnnouncement,
    seats,
    setSeats,
    isMuted,
    setIsMuted,
    mediaStream,
    setMediaStream,
}) => {
    const [isEditingRoom, setIsEditingRoom] = useState(false);
    const [showPowerOptions, setShowPowerOptions] = useState(false);
    const [tempRoomAvatar, setTempRoomAvatar] = useState(roomAvatar);
    const [tempRoomName, setTempRoomName] = useState(roomName);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const startMicrophone = async () => {
        if (mediaStream) {
            mediaStream.getTracks().forEach(track => track.stop());
        }
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            stream.getAudioTracks().forEach(track => track.enabled = false); // Start muted
            setMediaStream(stream);
            setIsMuted(true);
        } catch (err) {
            console.error("Error accessing microphone:", err);
            // Optionally, inform the user that permission is needed
        }
    };

    const stopMicrophone = () => {
        if (mediaStream) {
            mediaStream.getTracks().forEach(track => track.stop());
            setMediaStream(null);
        }
    };

    const handleSeatClick = (seatNumber: number) => {
        setSeats(currentSeats => {
            const userIsAlreadySeated = currentSeats.some(s => s.user?.username === currentUsername);
            const clickedSeat = currentSeats.find(s => s.number === seatNumber);
            
            // Logic to sit down
            if (clickedSeat && !clickedSeat.user && !userIsAlreadySeated) {
                startMicrophone(); // Request mic access
                return currentSeats.map(s => 
                    s.number === seatNumber 
                    ? { ...s, user: { avatarUrl: currentUserAvatar, username: currentUsername, isMuted: true } } 
                    : s
                );
            }
            
            // Logic to stand up
            if (clickedSeat && clickedSeat.user?.username === currentUsername) {
                stopMicrophone(); // Release mic
                return currentSeats.map(s => 
                    s.number === seatNumber 
                    ? { ...s, user: null } 
                    : s
                );
            }

            return currentSeats; // No change
        });
    };

    const handleToggleMute = () => {
        if (!mediaStream) return;
        
        const newMutedState = !isMuted;
        mediaStream.getAudioTracks().forEach(track => track.enabled = !newMutedState);
        setIsMuted(newMutedState);

        // Update the seat UI to show mute status
        setSeats(currentSeats => 
            currentSeats.map(s => 
                s.user?.username === currentUsername 
                    ? { ...s, user: { ...s.user!, isMuted: newMutedState } } 
                    : s
            )
        );
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                if (e.target?.result) {
                    setTempRoomAvatar(e.target.result as string);
                }
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSaveChanges = () => {
        setRoomAvatar(tempRoomAvatar);
        setRoomName(tempRoomName);
        setIsEditingRoom(false);
    };

    const handleOpenEditModal = () => {
        setTempRoomAvatar(roomAvatar);
        setTempRoomName(roomName);
        setIsEditingRoom(true);
    };
    
    const handleMinimize = () => {
        setShowPowerOptions(false);
        onMinimizeRoom();
    };

    const handleLeave = () => {
        setShowPowerOptions(false);
        onLeaveRoom();
    };
    
    const isUserSeated = seats.some(s => s.user?.username === currentUsername);

    return (
        <div className="relative h-full w-full bg-cover bg-center text-white flex flex-col overflow-hidden" style={{backgroundImage: "url('https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1287&auto=format&fit=crop')"}}>
            <div className="absolute inset-0 bg-gradient-to-b from-emerald-900/50 via-teal-900/70 to-gray-900/90 backdrop-brightness-75"></div>
            
            <Sparkle top={10} left={80} />
            <Sparkle top={15} left={20} size={3}/>
            <Sparkle top={25} left={95} />
            <Sparkle top={50} left={5} size={3}/>
            <Sparkle top={70} left={90} />
            <Sparkle top={85} left={40} size={3}/>

            <div className="relative z-10 flex-1 flex flex-col h-full">
                {/* Header */}
                <header className="flex items-start justify-between p-4 pt-8 flex-shrink-0">
                    <div 
                        className="flex items-center space-x-2 p-1 pr-3 rounded-full bg-black/40 backdrop-blur-sm cursor-pointer hover:bg-black/60 transition-colors"
                        onClick={handleOpenEditModal}
                        aria-label="Edit room info"
                        role="button"
                    >
                        <img src={roomAvatar} alt="Host" className="w-10 h-10 rounded-full border-2 border-yellow-400 object-cover" />
                        <div>
                            <h1 className="font-bold text-sm flex items-center">
                                <span className="text-red-400 text-lg mr-1">♥</span> {roomName}
                            </h1>
                            <p className="text-xs text-white/70">ID:944384</p>
                        </div>
                    </div>
                    <div className="flex items-center space-x-2 relative">
                        <button className="p-2 rounded-full bg-black/40 backdrop-blur-sm"><Users size={20} /></button>
                        <button className="p-2 rounded-full bg-black/40 backdrop-blur-sm"><Settings size={20} /></button>
                        <button onClick={() => setShowPowerOptions(true)} className="p-2 rounded-full bg-black/40 backdrop-blur-sm"><Power size={20} /></button>
                        
                        {showPowerOptions && (
                            <>
                                <div className="absolute top-12 right-0 bg-gray-800 rounded-lg shadow-2xl border border-white/20 w-48 animate-fade-in z-50">
                                    <button onClick={handleMinimize} className="w-full text-left flex items-center px-4 py-3 text-sm hover:bg-gray-700 rounded-t-lg">
                                        <ArrowDownLeft size={16} className="mr-3" /> Minimize Room
                                    </button>
                                    <button onClick={handleLeave} className="w-full text-left flex items-center px-4 py-3 text-sm text-red-400 hover:bg-gray-700 rounded-b-lg">
                                        <LogOut size={16} className="mr-3" /> Leave Room
                                    </button>
                                </div>
                                <div onClick={() => setShowPowerOptions(false)} className="fixed inset-0 bg-transparent z-40"></div>
                            </>
                        )}
                    </div>
                </header>

                {/* Main content */}
                <main className="flex-1 flex flex-col items-center justify-between px-4 pt-4">
                    {/* Seats container */}
                    <div>
                        <Seat seatInfo={seats[0]} isHost onClick={() => handleSeatClick(1)}/>
                        <div className="grid grid-cols-4 gap-x-4 gap-y-2 mt-4 w-full max-w-sm">
                            {seats.slice(1).map(seat => <Seat key={seat.number} seatInfo={seat} onClick={() => handleSeatClick(seat.number)}/>)}
                        </div>
                    </div>

                    {/* Bottom section */}
                    <div className="flex-shrink-0 px-4 pb-4 space-y-3">
                        <p className="text-center text-green-300 text-sm font-medium">
                            {roomAnnouncement || "Welcome to Haza! Please show respect to one another and be courteous."}
                        </p>
                        <p className="text-center text-sm text-white/90">
                            welcome 🍷 <span className="font-bold tracking-widest" dangerouslySetInnerHTML={{ __html: currentUsername }}/> entered the room
                        </p>
                    </div>
                </main>
            </div>

            {/* Footer */}
            <footer className="relative z-10 flex items-center justify-between p-4 bg-black/20 backdrop-blur-sm border-t border-white/10 flex-shrink-0">
                <button className="px-4 py-2 rounded-full bg-black/50 text-sm text-white/80">
                    Say Hi
                </button>
                <div className="flex items-center space-x-2">
                    <button className="p-3 rounded-full bg-black/50"><Volume2 size={22} /></button>
                     <button 
                        onClick={handleToggleMute}
                        disabled={!isUserSeated}
                        className={`p-3 rounded-full transition-colors ${isUserSeated ? 'bg-black/50' : 'bg-black/20 text-white/40 cursor-not-allowed'}`}
                        aria-label={isMuted ? 'Unmute microphone' : 'Mute microphone'}
                    >
                        {isMuted ? <MicOff size={22} /> : <Mic size={22} className="text-green-400" />}
                    </button>
                    <button className="p-3 rounded-full bg-black/50"><MessageSquare size={22} /></button>
                    <button className="p-3 rounded-full bg-gradient-to-br from-pink-500 to-purple-600 shadow-lg shadow-pink-500/50">
                        <Gift size={24} />
                    </button>
                    <button className="p-3 rounded-full bg-black/50"><LayoutGrid size={22} /></button>
                </div>
            </footer>
            
            {/* Edit Room Modal */}
            {isEditingRoom && (
                <div className="absolute inset-0 bg-black/70 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
                    <div className="bg-gray-800 rounded-xl p-6 w-full max-w-sm text-white border border-white/20 shadow-2xl animate-fade-in">
                        <h2 className="text-xl font-bold text-center mb-4">Edit Room Info</h2>
                        
                        <div className="flex justify-center mb-4">
                            <div className="relative group cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                                <img src={tempRoomAvatar} alt="Room Avatar" className="w-24 h-24 rounded-full object-cover border-2 border-yellow-400"/>
                                <div className="absolute inset-0 bg-black/60 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Edit size={24} className="text-white"/>
                                </div>
                            </div>
                            <input
                                type="file"
                                ref={fileInputRef}
                                onChange={handleFileChange}
                                className="hidden"
                                accept="image/*"
                                aria-label="Change room avatar"
                                aria-hidden="true"
                            />
                        </div>

                        <div className="mb-6">
                            <label htmlFor="roomNameInput" className="block text-sm font-medium text-gray-300 mb-1">Room Name</label>
                            <input
                                id="roomNameInput"
                                type="text"
                                value={tempRoomName}
                                onChange={(e) => setTempRoomName(e.target.value)}
                                className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white focus:ring-yellow-500 focus:border-yellow-500 transition"
                                aria-label="Room name"
                            />
                        </div>
                        
                        <div className="flex justify-end space-x-3">
                            <button 
                                onClick={() => setIsEditingRoom(false)}
                                className="px-4 py-2 rounded-md bg-gray-600 hover:bg-gray-500 transition-colors"
                            >
                                Cancel
                            </button>
                            <button 
                                onClick={handleSaveChanges}
                                className="px-4 py-2 rounded-md bg-yellow-500 text-black font-bold hover:bg-yellow-400 transition-colors"
                            >
                                Save
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};