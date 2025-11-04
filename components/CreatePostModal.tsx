import React, { useState, useRef } from 'react';
import { ImagePlus, X } from 'lucide-react';

interface CreatePostModalProps {
    onCancel: () => void;
    onCreate: (details: { imageUrl: string; caption: string }) => void;
}

export const CreatePostModal: React.FC<CreatePostModalProps> = ({ onCancel, onCreate }) => {
    const [imageUrl, setImageUrl] = useState<string | null>(null);
    const [caption, setCaption] = useState('');
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                if (e.target?.result) {
                    setImageUrl(e.target.result as string);
                }
            };
            reader.readAsDataURL(file);
        }
    };

    const handleCreateClick = () => {
        if (imageUrl) {
            onCreate({ imageUrl, caption });
        }
    };

    return (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in" onClick={onCancel}>
            <div className="bg-gray-800 rounded-xl p-6 w-full max-w-sm text-white border border-white/20 shadow-2xl" onClick={(e) => e.stopPropagation()}>
                <h2 className="text-xl font-bold text-center mb-4">Create New Post</h2>
                
                <div 
                    className="relative w-full aspect-square bg-gray-700 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-500 cursor-pointer mb-4"
                    onClick={() => fileInputRef.current?.click()}
                >
                    {imageUrl ? (
                        <>
                            <img src={imageUrl} alt="Post preview" className="w-full h-full object-cover rounded-lg" />
                            <button onClick={(e) => { e.stopPropagation(); setImageUrl(null); }} className="absolute top-2 right-2 p-1 bg-black/50 rounded-full hover:bg-black/70 transition-colors"><X size={16} /></button>
                        </>
                    ) : (
                        <div className="text-center text-gray-400">
                            <ImagePlus size={48} className="mx-auto" />
                            <p className="mt-2">Click to upload image</p>
                        </div>
                    )}
                </div>
                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    className="hidden"
                    accept="image/*"
                    aria-label="Upload image"
                    aria-hidden="true"
                />

                <div className="mb-6">
                    <label htmlFor="captionInput" className="block text-sm font-medium text-gray-300 mb-1">Caption</label>
                    <input
                        id="captionInput"
                        type="text"
                        value={caption}
                        onChange={(e) => setCaption(e.target.value)}
                        className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white focus:ring-yellow-500 focus:border-yellow-500 transition"
                        placeholder="Write a caption..."
                        maxLength={100}
                    />
                </div>
                
                <div className="flex justify-end space-x-3">
                    <button 
                        onClick={onCancel}
                        className="px-4 py-2 rounded-md bg-gray-600 hover:bg-gray-500 transition-colors"
                    >
                        Cancel
                    </button>
                    <button 
                        onClick={handleCreateClick}
                        disabled={!imageUrl}
                        className="px-4 py-2 rounded-md bg-yellow-500 text-black font-bold hover:bg-yellow-400 transition-colors disabled:bg-gray-500 disabled:cursor-not-allowed"
                    >
                        Post
                    </button>
                </div>
            </div>
        </div>
    );
};
