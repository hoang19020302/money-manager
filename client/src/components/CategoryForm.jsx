import { useState } from 'react';
import { toast } from 'react-hot-toast';
import axiosConfig from '../util/axiosConfig';
import { API_ENDPOINTS } from '../util/apiEndpoints';
import EmojiPicker from 'emoji-picker-react';
import { Smile } from 'lucide-react';

const CategoryForm = ({ editMode = false, category, onSuccess }) => {
    const [name, setName] = useState(category?.name || '');
    const [type, setType] = useState(category?.type || 'expense');
    const [icon, setIcon] = useState(category?.icon || '');
    const [loading, setLoading] = useState(false);
    const [showPicker, setShowPicker] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!name.trim()) {
            toast.error('Name is required');
            return;
        }

        try {
            setLoading(true);

            if (editMode) {
                await axiosConfig.put(
                    `${API_ENDPOINTS.UPDATE_CATEGORY}/${category.id}`,
                    { name, type, icon },
                );
                toast.success('Category updated successfully');
            } else {
                await axiosConfig.post(API_ENDPOINTS.ADD_CATEGORY, {
                    name,
                    type,
                    icon,
                });
                toast.success('Category added successfully');
            }

            onSuccess();
        } catch (error) {
            console.error(error.message);
            toast.error(error.message || 'Failed to save category');
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Category Name
                </label>
                <input
                    type="text"
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="e.g. Food, Bills, Shopping"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
            </div>

            {/* Type */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Type
                </label>
                <select
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                    <option value="expense">Expense</option>
                    <option value="income">Income</option>
                </select>
            </div>

            {/* Icon Picker */}
            <div className="relative">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Icon
                </label>
                <div className="flex items-center gap-2">
                    <div
                        className="w-10 h-10 border border-gray-300 rounded-md flex items-center justify-center text-xl cursor-pointer hover:bg-gray-50"
                        onClick={() => setShowPicker((prev) => !prev)}
                    >
                        {icon || <Smile className="text-gray-400" size={20} />}
                    </div>
                    <span className="text-sm text-gray-500">
                        {icon ? 'Click to change' : 'Pick an emoji'}
                    </span>
                </div>

                {showPicker && (
                    <div className="absolute bottom-[110%] left-0 z-50 mb-2">
                        <EmojiPicker
                            height={400}
                            width={320}
                            onEmojiClick={(emojiData) => {
                                setIcon(emojiData.emoji);
                                setShowPicker(false);
                            }}
                            theme="light"
                        />
                    </div>
                )}
            </div>

            {/* Submit */}
            <button
                type="submit"
                disabled={loading}
                className={`w-full py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-md font-medium transition ${
                    loading ? 'opacity-50 cursor-not-allowed' : ''
                }`}
            >
                {loading
                    ? 'Saving...'
                    : editMode
                    ? 'Update Category'
                    : 'Add Category'}
            </button>
        </form>
    );
};

export default CategoryForm;
