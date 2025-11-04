export interface Post {
  id: number;
  imageUrl: string;
  views: string;
  user: {
    name: string;
    avatarUrl: string;
    flag: string; 
    username: string;
  };
}

export interface Room {
    id: number | string;
    name: string;
    owner: string;
    ownerAvatar: string;
    participants: number;
    bgUrl: string;
    tags: string[];
    isLocked: boolean;
    announcement?: string;
    roomAvatarUrl?: string;
}

export interface UserProfile {
  id: string;
  username: string;
  avatarUrl: string;
  followers: number;
  following: number;
}

export interface Occupant {
    avatarUrl: string;
    username: string;
    isMuted: boolean;
}

export interface SeatState {
    number: number;
    user: Occupant | null;
}
