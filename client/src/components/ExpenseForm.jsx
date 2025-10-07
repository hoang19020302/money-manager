import { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import EmojiPicker from 'emoji-picker-react';
import { Smile } from 'lucide-react';
import axiosConfig from '../util/axiosConfig';
import { API_ENDPOINTS } from '../util/apiEndpoints';

const ExpenseForm = ({ onSuccess }) => {
    const [name, setName] = useState('');
    const [amount, setAmount] = useState('');
    const [date, setDate] = useState('');
    const [icon, setIcon] = useState('');
    const [categoryId, setCategoryId] = useState('');
    const [categories, setCategories] = useState([]);
    const [showPicker, setShowPicker] = useState(false);
    const [loading, setLoading] = useState(false);

    const fetchCategories = async () => {
        if (loading) return;
        setLoading(true);
        try {
            const res = await axiosConfig.get(
                `${API_ENDPOINTS.GET_CATEGORY_BY_TYPE}/expense`,
            );
            setCategories(res.data);
            console.log(res.data);
        } catch (err) {
            toast.error('Failed to load categories');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!name.trim() || !amount || !categoryId) {
            toast.error('Please fill in all required fields');
            return;
        }

        try {
            setLoading(true);
            await axiosConfig.post(API_ENDPOINTS.ADD_EXPENSE, {
                name,
                amount,
                icon,
                categoryId,
                date: date || new Date().toISOString().split('T')[0],
            });
            toast.success('Expense added successfully');
            onSuccess();
        } catch (err) {
            toast.error(err.message || 'Failed to add Expense');
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4 relative">
            {/* Name */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Name
                </label>
                <input
                    type="text"
                    placeholder="e.g. Freelance project"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-purple-500"
                />
            </div>

            {/* Amount */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Amount
                </label>
                <input
                    type="number"
                    placeholder="e.g. 500"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-purple-500"
                />
            </div>

            {/* Category */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Category
                </label>
                <select
                    value={categoryId}
                    onChange={(e) => setCategoryId(e.target.value)}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-purple-500"
                >
                    <option value="">Select category</option>
                    {categories.map((c) => (
                        <option key={c.id} value={c.id}>
                            {c.icon} {c.name}
                        </option>
                    ))}
                </select>
            </div>

            {/* Date */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Date
                </label>
                <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-purple-500"
                />
            </div>

            {/* Icon Picker */}
            <div className="relative">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Icon
                </label>
                <div className="flex items-center gap-2">
                    <div
                        className="w-10 h-10 border border-gray-300 rounded-md flex items-center justify-center text-xl cursor-pointer hover:bg-gray-50"
                        onClick={() => setShowPicker((p) => !p)}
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
                            onEmojiClick={(e) => {
                                setIcon(e.emoji);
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
                className={`w-full py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-md font-medium transition ${loading ? 'opacity-50 cursor-not-allowed' : ''
                    }`}
            >
                {loading ? 'Saving...' : 'Add Expense'}
            </button>
        </form>
    );
};

export default ExpenseForm;
