import React, { useState } from 'react';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { ProfilePage } from './components/ProfilePage';
import { LiveChatRoom } from './components/LiveChatRoom';
import { PartyPage } from './components/PartyPage';
import { MinimizedRoom } from './components/MinimizedRoom';
import { MePage } from './components/MePage';
import { WalletPage } from './components/WalletPage';
import { MessagePage } from './components/MessagePage';
import { SettingsPage } from './components/SettingsPage';
import { CreateRoomModal } from './components/CreateRoomModal';
import { SearchModal } from './components/SearchModal';
import { FeedbackPage } from './components/FeedbackPage';
import type { Room, Post, UserProfile, SeatState } from './types';

const initialRooms: Room[] = [
    { id: 1, name: "Sanam's Room", owner: 'Sanam', ownerAvatar: 'https://picsum.photos/seed/sanam/40/40', roomAvatarUrl: 'https://picsum.photos/seed/sanam/40/40', participants: 13, bgUrl: 'https://picsum.photos/seed/room1/300/400', tags: ['New', 'Chat'], isLocked: false, announcement: 'Welcome to my cozy corner!' },
    { id: 2, name: 'Friendship Zone', owner: 'Ali Khan', ownerAvatar: 'https://picsum.photos/seed/ali/40/40', roomAvatarUrl: 'https://picsum.photos/seed/ali/40/40', participants: 25, bgUrl: 'https://picsum.photos/seed/room2/300/400', tags: ['Friends'], isLocked: false, announcement: 'Only good vibes here!' },
    { id: 3, name: 'PK Official', owner: 'Zeeshan', ownerAvatar: 'https://picsum.photos/seed/zeeshan/40/40', roomAvatarUrl: 'https://picsum.photos/seed/zeeshan/40/40', participants: 8, bgUrl: 'https://picsum.photos/seed/room3/300/400', tags: ['Official'], isLocked: true, announcement: 'Official room for PK fans.' },
    { id: 4, name: "Let's Talk", owner: 'Aanya', ownerAvatar: 'https://picsum.photos/seed/aanya/40/40', roomAvatarUrl: 'https://picsum.photos/seed/aanya/40/40', participants: 42, bgUrl: 'https://picsum.photos/seed/room4/300/400', tags: ['Chat'], isLocked: false, announcement: 'Lets have a great conversation.' },
    { id: 5, name: 'Music Vibes', owner: 'DJ Rax', ownerAvatar: 'https://picsum.photos/seed/djrax/40/40', roomAvatarUrl: 'https://picsum.photos/seed/djrax/40/40', participants: 50, bgUrl: 'https://picsum.photos/seed/room5/300/400', tags: ['Music'], isLocked: false, announcement: 'Request your favorite tracks!' },
    { id: 6, name: 'Gamers Den', owner: 'ProGamer', ownerAvatar: 'https://picsum.photos/seed/progamer/40/40', roomAvatarUrl: 'https://picsum.photos/seed/progamer/40/40', participants: 18, bgUrl: 'https://picsum.photos/seed/room6/300/400', tags: ['Gaming', 'Fun'], isLocked: false, announcement: 'Discussing the latest games.' },
];

const mockPosts: Post[] = [
    { id: 1, imageUrl: 'https://picsum.photos/seed/post1/400/600', views: '1.3', user: { name: 'LAJPARI R...', avatarUrl: 'https://picsum.photos/seed/avatar1/40/40', flag: '🇵🇰', username: 'LAJPARI' } },
    { id: 2, imageUrl: 'https://picsum.photos/seed/post2/400/500', views: '1.2', user: { name: 'Ao krwo😋😘', avatarUrl: 'https://picsum.photos/seed/avatar2/40/40', flag: '🇵🇰', username: 'mr.zeeshan' } },
    { id: 3, imageUrl: 'https://picsum.photos/seed/post3/400/550', views: '1.10', user: { name: 'UrMe destiNy☠️', avatarUrl: 'https://picsum.photos/seed/avatar3/40/40', flag: '🇵🇰', username: 'UME HANI' } },
    { id: 4, imageUrl: 'https://picsum.photos/seed/post4/400/650', views: '1.2', user: { name: 'Aunya', avatarUrl: 'https://picsum.photos/seed/avatar4/40/40', flag: '🇵🇰', username: 'Aanya❤' } },
    { id: 5, imageUrl: 'https://picsum.photos/seed/post5/400/580', views: '2.5', user: { name: 'Evening Vibes', avatarUrl: 'https://picsum.photos/seed/avatar5/40/40', flag: '🇵🇰', username: 'Ali' } },
    { id: 6, imageUrl: 'https://picsum.photos/seed/post6/400/520', views: '3.1', user: { name: 'City Lights', avatarUrl: 'https://picsum.photos/seed/avatar6/40/40', flag: '🇵🇰', username: 'Sana' } },
];

const mockUsers: UserProfile[] = [
    { id: '1001', username: 'Sanam', avatarUrl: 'https://picsum.photos/seed/sanam/200', followers: 125, following: 80 },
    { id: '1002', username: 'Ali Khan', avatarUrl: 'https://picsum.photos/seed/ali/200', followers: 250, following: 120 },
    { id: '1003', username: 'Zeeshan', avatarUrl: 'https://picsum.photos/seed/zeeshan/200', followers: 80, following: 50 },
    { id: '1004', username: 'Aanya', avatarUrl: 'https://picsum.photos/seed/aanya/200', followers: 420, following: 200 },
];

const createInitialSeats = (): SeatState[] => Array.from({ length: 9 }, (_, i) => ({
    number: i + 1,
    user: null,
}));

const App: React.FC = () => {
    const [currentView, setCurrentView] = useState('profile');
    const [activeHeaderTab, setActiveHeaderTab] = useState('Popular');
    const [avatarUrl, setAvatarUrl] = useState('https://picsum.photos/seed/hrithik/200');
    const [username, setUsername] = useState('i a M KİLLER');
    
    const [liveRooms, setLiveRooms] = useState<Room[]>(initialRooms);
    const [posts, setPosts] = useState<Post[]>(mockPosts);
    const [isRoomMinimized, setIsRoomMinimized] = useState(false);
    const [liveRoomAvatar, setLiveRoomAvatar] = useState('https://picsum.photos/seed/user123/40/40');
    const [liveRoomName, setLiveRoomName] = useState("Me's Room");
    const [liveRoomAnnouncement, setLiveRoomAnnouncement] = useState('');
    const [isCreatingRoom, setIsCreatingRoom] = useState(false);
    const [promotionalBannerUrls, setPromotionalBannerUrls] = useState<string[]>([]);
    const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
    const [searchedUser, setSearchedUser] = useState<UserProfile | null | undefined>(undefined);

    // State for live room seats and media
    const [seats, setSeats] = useState<SeatState[]>(createInitialSeats());
    const [isMuted, setIsMuted] = useState(true);
    const [mediaStream, setMediaStream] = useState<MediaStream | null>(null);

    const handleBannerUpload = (imageUrl: string) => {
        setPromotionalBannerUrls(prevUrls => [...prevUrls, imageUrl]);
    };

    const handleSearchUser = (id: string) => {
        const user = mockUsers.find(u => u.id === id);
        setSearchedUser(user || null);
    };

    const handleMinimizeRoom = () => {
        setIsRoomMinimized(true);
        setCurrentView('party'); 
    };

    const handleLeaveRoom = () => {
        setIsRoomMinimized(false);
        setCurrentView('party');
        // Clean up media stream and reset seats when leaving
        mediaStream?.getTracks().forEach(track => track.stop());
        setMediaStream(null);
        setSeats(createInitialSeats());
    };
    
    const handleMaximizeRoom = () => {
        setIsRoomMinimized(false);
        setCurrentView('go');
    };
    
    const handleJoinRoom = (room: Room) => {
        setLiveRoomAvatar(room.roomAvatarUrl || room.ownerAvatar);
        setLiveRoomName(room.name);
        setLiveRoomAnnouncement(room.announcement || '');
        // Clean up any previous room state before joining a new one
        if (mediaStream) {
            mediaStream.getTracks().forEach(track => track.stop());
            setMediaStream(null);
        }
        setSeats(createInitialSeats());
        setCurrentView('go');
    };
    
    const handleCreateRoom = (details: { name: string, avatar: string, announcement: string }) => {
        const plainUsername = username.replace(/<[^>]*>?/gm, '');
        
        const newRoom: Room = {
            id: Date.now(),
            name: details.name,
            owner: plainUsername,
            ownerAvatar: avatarUrl,
            participants: 1,
            bgUrl: `https://picsum.photos/seed/room${Date.now()}/300/400`,
            tags: ['New'],
            isLocked: false,
            announcement: details.announcement,
            roomAvatarUrl: details.avatar,
        };
        
        setLiveRoomAvatar(details.avatar); 
        setLiveRoomName(details.name);
        setLiveRoomAnnouncement(details.announcement);

        setLiveRooms(prevRooms => [newRoom, ...prevRooms]);
        setIsCreatingRoom(false);

        // Reset seats and media state for the newly created room
        if (mediaStream) {
            mediaStream.getTracks().forEach(track => track.stop());
            setMediaStream(null);
        }
        setSeats(createInitialSeats());

        setCurrentView('go');
    };

    const renderMainContent = () => {
        if (currentView === 'go' && !isRoomMinimized) {
            return <LiveChatRoom 
                onLeaveRoom={handleLeaveRoom}
                onMinimizeRoom={handleMinimizeRoom}
                currentUserAvatar={avatarUrl}
                currentUsername={username}
                roomAvatar={liveRoomAvatar}
                setRoomAvatar={setLiveRoomAvatar}
                roomName={liveRoomName}
                // FIX: Pass the 'setLiveRoomName' state setter instead of the undefined 'setRoomName'.
                setRoomName={setLiveRoomName}
                roomAnnouncement={liveRoomAnnouncement}
                seats={seats}
                setSeats={setSeats}
                isMuted={isMuted}
                setIsMuted={setIsMuted}
                mediaStream={mediaStream}
                setMediaStream={setMediaStream}
            />;
        }

        const plainUsername = username.replace(/<[^>]*>?/gm, '');
        const userRoom = liveRooms.find(room => room.owner === plainUsername);

        const renderCombinedView = () => (
             <div className="relative h-full flex flex-col bg-gray-100">
                <div className="absolute top-0 left-0 right-0 h-[40vh] bg-gradient-to-b from-sky-400 via-blue-500 to-indigo-600 z-0">
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20"></div>
                </div>
                <div className="relative z-10 h-full flex flex-col">
                    <Header activeHeaderTab={activeHeaderTab} setActiveHeaderTab={setActiveHeaderTab} onSearchClick={() => setIsSearchModalOpen(true)} />
                    <main className="flex-1 overflow-y-auto pb-16 scrollbar-hide">
                        <div className="bg-gray-100 rounded-t-3xl min-h-full pt-4">
                           {activeHeaderTab === 'Popular' ? (
                                <PartyPage rooms={liveRooms} onJoinRoom={handleJoinRoom} posts={posts} bannerUrls={promotionalBannerUrls} />
                           ) : (
                                <MePage 
                                  userRoom={userRoom}
                                  onShowCreateRoomModal={() => setIsCreatingRoom(true)}
                                  onJoinRoom={handleJoinRoom}
                                />
                           )}
                        </div>
                    </main>
                </div>
            </div>
        );

        switch (currentView) {
            case 'profile':
                return (
                    <main className="h-full overflow-y-auto pb-16 scrollbar-hide">
                        <ProfilePage 
                            avatarUrl={avatarUrl}
                            setAvatarUrl={setAvatarUrl}
                            username={username}
                            setUsername={setUsername}
                            onWalletClick={() => setCurrentView('wallet')}
                            onSettingsClick={() => setCurrentView('settings')}
                        />
                    </main>
                );
            case 'wallet':
                return <WalletPage onBack={() => setCurrentView('profile')} />;
            case 'settings':
                return <SettingsPage onBack={() => setCurrentView('profile')} onFeedbackClick={() => setCurrentView('feedback')} />;
            case 'feedback':
                return <FeedbackPage onBack={() => setCurrentView('settings')} onBannerUpload={handleBannerUpload} />;
            case 'msg':
                return <MessagePage onBack={() => setCurrentView('party')} />;
            case 'party':
            case 'home':
            default:
                return renderCombinedView();
        }
    };

    return (
        <div className="relative h-screen w-full max-w-md mx-auto font-sans overflow-hidden">
            {renderMainContent()}
            {isCreatingRoom && (
                <CreateRoomModal
                    onCancel={() => setIsCreatingRoom(false)}
                    onCreate={handleCreateRoom}
                    initialAvatar={avatarUrl}
                    initialName={username}
                />
            )}
            {isSearchModalOpen && (
                <SearchModal 
                    onClose={() => {
                        setIsSearchModalOpen(false);
                        setSearchedUser(undefined);
                    }}
                    onSearch={handleSearchUser}
                    searchResult={searchedUser}
                />
            )}
            {currentView !== 'go' && currentView !== 'wallet' && currentView !== 'settings' && currentView !== 'feedback' && <BottomNav currentView={currentView} setCurrentView={setCurrentView} />}
            {isRoomMinimized && <MinimizedRoom avatarUrl={liveRoomAvatar} onClick={handleMaximizeRoom} />}
        </div>
    );
};

// Custom scrollbar-hide utility & global animations
const style = document.createElement('style');
style.textContent = `
    .scrollbar-hide::-webkit-scrollbar {
        display: none;
    }
    .scrollbar-hide {
        -ms-overflow-style: none;
        scrollbar-width: none;
    }
    @keyframes fadeIn {
        from { opacity: 0; transform: scale(0.95); }
        to { opacity: 1; transform: scale(1); }
    }
    .animate-fade-in {
        animation: fadeIn 0.2s ease-out forwards;
    }
    @keyframes spin-slow {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
    }
    .animate-spin-slow {
        animation: spin-slow 8s linear infinite;
    }
    @keyframes spin-reverse-slow {
        from { transform: rotate(360deg); }
        to { transform: rotate(0deg); }
    }
    .animate-spin-reverse-slow {
        animation: spin-reverse-slow 10s linear infinite;
    }
    @keyframes pulse-glow {
        0%, 100% {
            box-shadow: 0 0 10px 2px rgba(251, 191, 36, 0.5);
            opacity: 0.8;
        }
        50% {
            box-shadow: 0 0 20px 8px rgba(251, 191, 36, 0.3);
            opacity: 1;
        }
    }
    .animate-pulse-glow {
        animation: pulse-glow 3s ease-in-out infinite;
    }
`;
document.head.append(style);

export default App;