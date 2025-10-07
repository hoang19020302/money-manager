import { useState, useRef } from 'react';
import EmojiPicker from 'emoji-picker-react';
import { toast } from 'react-hot-toast';
import { LoaderCircle, Upload, Smile } from 'lucide-react';
import axiosConfig from '../util/axiosConfig';
import { API_ENDPOINTS } from '../util/apiEndpoints';
import uploadProfileImage from '../util/uploadProfileImage';

const EditProfileForm = ({ user, setUser, onClose }) => {
    const [fullName, setFullName] = useState(user?.fullName || '');
    const [loadingUpload, setLoadingUpload] = useState(false);
    const [profileImageUrl, setProfileImageUrl] = useState(
        user?.profileImageUrl || '',
    );
    const [showEmojiPicker, setShowEmojiPicker] = useState(false);
    const [loading, setLoading] = useState(false);
    const inputRef = useRef();

    const handleImageUpload = async (e) => {
        e.preventDefault();
        setLoadingUpload(true);
        try {
            const imageUrl = await uploadProfileImage(e.target.files[0]);
            if (imageUrl) {
                setProfileImageUrl(imageUrl);
                toast.success('Profile image uploaded successfully!');
            }
        } catch (error) {
            console.error(error);
            toast.error('Failed to upload profile image.');
        } finally {
            setLoadingUpload(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const payload = { fullName, profileImageUrl };
            const response = await axiosConfig.patch(
                API_ENDPOINTS.UPDATE_PROFILE,
                payload,
            );
            if (response.status === 200) {
                setUser(response.data);
                toast.success('Profile updated successfully!');
                onClose();
            }
        } catch (error) {
            console.error(error);
            toast.error('Failed to update profile.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            {/* Avatar section */}
            <div className="flex flex-col items-center">
                <div className="relative">
                    <img
                        src={
                            profileImageUrl ||
                            `https://ui-avatars.com/api/?name=${encodeURIComponent(
                                fullName || 'User',
                            )}&background=random`
                        }
                        alt="Avatar"
                        className="w-24 h-24 rounded-full object-cover border border-gray-200 shadow-sm"
                    />

                    {/* Upload button */}
                    <button
                        type="button"
                        onClick={() => inputRef.current.click()}
                        className="absolute bottom-0 right-0 bg-gray-100 border border-gray-300 rounded-full p-1.5 hover:bg-gray-200 transition"
                    >
                        {loadingUpload ? (
                            <LoaderCircle className="animate-spin" size={14} />
                        ) : (
                            <Upload size={14} className="text-gray-700" />
                        )}
                    </button>

                    {/* Emoji button */}
                    <button
                        disabled={loadingUpload}
                        type="button"
                        onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                        className="absolute bottom-0 left-0 bg-gray-100 border border-gray-300 rounded-full p-1.5 hover:bg-gray-200 transition"
                    >
                        <Smile size={14} className="text-gray-700" />
                    </button>

                    {showEmojiPicker && (
                        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 z-50">
                            <EmojiPicker
                                onEmojiClick={(emoji) => {
                                    setProfileImageUrl(
                                        `https://api.dicebear.com/9.x/notionists/svg?seed=${emoji.emoji}`,
                                    );
                                    setShowEmojiPicker(false);
                                }}
                            />
                        </div>
                    )}
                </div>
                <input
                    type="file"
                    accept="image/*"
                    ref={inputRef}
                    onChange={handleImageUpload}
                    className="hidden"
                />
            </div>

            {/* Name */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name
                </label>
                <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-purple-500"
                    required
                />
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-3">
                <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100"
                >
                    Cancel
                </button>

                <button
                    type="submit"
                    disabled={loading}
                    className="px-5 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-md flex items-center gap-2 transition disabled:opacity-50"
                >
                    {loading ? (
                        <>
                            <LoaderCircle className="animate-spin" size={16} />
                            Saving...
                        </>
                    ) : (
                        'Save Changes'
                    )}
                </button>
            </div>
        </form>
    );
};

export default EditProfileForm;
