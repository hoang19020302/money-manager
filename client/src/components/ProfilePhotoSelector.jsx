import { useRef, useState } from 'react';
import { Trash, Upload, User } from 'lucide-react';
const ProfilePhotoSelector = ({ image, setImage }) => {
    const inputRef = useRef(null);
    const [previewUrl, setPreviewUrl] = useState(null);

    const handleSubmit = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImage(file);
            const preview = URL.createObjectURL(file);
            setPreviewUrl(preview);
        }
    };

    const removeImage = (e) => {
        e.preventDefault();
        setImage(null);
        setPreviewUrl(null);
    };

    const onChooseFile = (e) => {
        e.preventDefault();
        inputRef.current?.click();
    };

    return (
        <div className="flex justify-center mb-6">
            <input
                type="file"
                accept="image/*"
                ref={inputRef}
                onChange={handleSubmit}
                className="hidden"
            />

            {/* Nếu chưa có ảnh */}
            {!image ? (
                <div
                    className="relative w-24 h-24 md:w-28 md:h-28 rounded-full bg-purple-100 flex items-center justify-center cursor-pointer hover:bg-purple-200 transition-colors duration-300"
                >
                    <User className="w-10 h-10 text-purple-600" />
                    <button
                        onClick={onChooseFile}
                        className="absolute bottom-0 right-0 w-8 h-8 flex items-center justify-center bg-purple-200 hover:bg-purple-300 text-white rounded-full shadow-md transition-colors"
                    >
                        <Upload size={15} className="text-purple-500" />
                    </button>
                </div>
            ) : (
                // Nếu đã chọn ảnh
                <div className="relative group">
                    <img
                        src={previewUrl}
                        alt="Preview"
                        className="w-24 h-24 md:w-28 md:h-28 object-cover rounded-full border-2 border-purple-200 shadow-sm"
                    />

                    <div className="absolute inset-0 bg-black/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>

                    {/* Nút xoá ảnh, hiện khi hover */}
                    <button
                        type="button"
                        onClick={removeImage}
                        className="absolute top-0 right-0 w-7 h-7 flex items-center justify-center rounded-full bg-white text-gray-600 shadow hover:text-red-500 hover:bg-gray-100 transition-colors duration-200 opacity-0 group-hover:opacity-100"
                    >
                        <Trash size={15} />
                    </button>
                </div>
            )}
        </div>
    );
};

export default ProfilePhotoSelector;
