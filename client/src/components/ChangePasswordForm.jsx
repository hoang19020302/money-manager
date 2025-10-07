import { useState } from 'react';
import { toast } from 'react-hot-toast';
import { Eye, EyeOff, Lock, LoaderCircle } from 'lucide-react';
import axiosConfig from '../util/axiosConfig';
import { API_ENDPOINTS } from '../util/apiEndpoints';

const ChangePasswordForm = ({ onClose }) => {
    const [oldPassword, setOldPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [errorNewPassword, setErrorNewPassword] = useState(null);
    const [errorOldPassword, setErrorOldPassword] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!oldPassword || !newPassword || !confirmPassword) {
            toast.error('Please fill in all fields.');
            return;
        }

        if (newPassword.length < 6) {
            toast.error('New password must be at least 6 characters.');
            return;
        }

        if (newPassword !== confirmPassword) {
            toast.error('Passwords do not match.');
            return;
        }

        try {
            setLoading(true);
            const res = await axiosConfig.post(API_ENDPOINTS.CHANGE_PASSWORD, {
                oldPassword,
                newPassword,
            });

            if (res.status === 200) {
                toast.success(
                    'Password changed successfully. Please log in again.',
                );
                console.log(res.data);
                onClose();
            }
        } catch (error) {
            console.error(error);
            toast.error(
                error.response?.data?.message || 'Failed to change password.',
            );
            if (error.newPassword && error.newPassword.length > 0) {
                setErrorNewPassword(error?.newPassword);
            } else if (error.oldPassword && error.oldPassword.length > 0) {
                setErrorOldPassword(error?.oldPassword);
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            {/* Old Password */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Current Password
                </label>
                <div className="relative">
                    <input
                        type={showPassword ? 'text' : 'password'}
                        value={oldPassword}
                        onChange={(e) => setOldPassword(e.target.value)}
                        className="w-full border border-gray-300 rounded-md px-3 py-2 pr-10 focus:ring-2 focus:ring-purple-500"
                        placeholder="Enter your current password"
                        required
                    />
                    <button
                        type="button"
                        className="absolute right-3 top-2.5 text-gray-500 hover:text-gray-700"
                        onClick={() => setShowPassword(!showPassword)}
                    >
                        {showPassword ? (
                            <EyeOff size={18} />
                        ) : (
                            <Eye size={18} />
                        )}
                    </button>
                    {/* Error */}
                    {errorOldPassword && (
                        <p className="text-red-500 font-bold">
                            {errorOldPassword}
                        </p>
                    )}
                </div>
            </div>

            {/* New Password */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    New Password
                </label>
                <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-purple-500"
                    placeholder="Enter new password"
                    required
                />
                {/* Error */}
                {errorNewPassword && (
                    <p className="text-red-500 font-bold">{errorNewPassword}</p>
                )}
            </div>

            {/* Confirm Password */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Confirm New Password
                </label>
                <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-purple-500"
                    placeholder="Re-enter new password"
                    required
                />
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-3 pt-2">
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
                            Changing...
                        </>
                    ) : (
                        <>
                            <Lock size={16} />
                            Change Password
                        </>
                    )}
                </button>
            </div>
        </form>
    );
};

export default ChangePasswordForm;
