import { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { Mail, User, Calendar, Clock, ArrowBigLeft } from 'lucide-react';
import { assets } from '../assets/assets';
import ChangePasswordForm from '../components/ChangePasswordForm';
import Modal from '../components/Modal';
import EditProfileForm from '../components/EditProfileForm';
import { useNavigate } from 'react-router-dom';

const ViewProfile = () => {
    const { user, setUser } = useContext(AppContext);
    const [openModal, setOpenModal] = useState(false);
    const [showChangePassword, setShowChangePassword] = useState(false);
    const navigate = useNavigate();
    if (!user) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-gray-50">
                <div className="text-gray-500">Loading profile...</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10 px-4">
            {/* Them nut quay lai voi icon tu lucide-react o goc phai */}
            <ArrowBigLeft size={32} className="absolute top-4 left-4 z-50 bg-purple-500 text-white rounded-full p-2 cursor-pointer" onClick={() => navigate('/dashboard')} />
            {/* Background image */}
            <img
                src={assets.login_bg}
                alt="Background"
                className="absolute inset-0 w-full h-full object-cover filter blur-sm"
            />
            {/* Container */}
            <div className="bg-white shadow-md border border-gray-100 rounded-2xl p-8 w-full max-w-2xl z-50">
                {/* Header */}
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
                    {/* Avatar */}
                    <div className="relative">
                        <img
                            src={
                                user.profileImageUrl ||
                                `https://ui-avatars.com/api/?name=${encodeURIComponent(
                                    user.fullName || 'User',
                                )}&background=random`
                            }
                            alt="Profile"
                            className="w-28 h-28 rounded-full object-cover border border-gray-200 shadow-sm"
                        />
                    </div>

                    {/* Info */}
                    <div className="flex-1 text-center sm:text-left">
                        <h2 className="text-2xl font-semibold text-gray-800 mb-1">
                            {user.fullName || 'Unnamed User'}
                        </h2>
                        <p className="text-gray-600 flex justify-center sm:justify-start items-center gap-2 mb-1">
                            <Mail size={16} className="text-purple-500" />
                            {user.email}
                        </p>
                        <p className="text-gray-500 text-sm flex justify-center sm:justify-start items-center gap-2">
                            <User size={16} className="text-purple-500" />
                            ID: {user.id}
                        </p>
                    </div>
                </div>

                {/* Divider */}
                <hr className="my-6 border-gray-200" />

                {/* Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="bg-gray-50 rounded-lg p-4">
                        <h4 className="text-sm font-semibold text-gray-700 mb-1">
                            Created At
                        </h4>
                        <p className="text-gray-600 flex items-center gap-2">
                            <Calendar size={16} className="text-purple-500" />
                            {user.createdAt
                                ? new Date(user.createdAt).toLocaleString()
                                : 'N/A'}
                        </p>
                    </div>

                    <div className="bg-gray-50 rounded-lg p-4">
                        <h4 className="text-sm font-semibold text-gray-700 mb-1">
                            Updated At
                        </h4>
                        <p className="text-gray-600 flex items-center gap-2">
                            <Clock size={16} className="text-purple-500" />
                            {user.updatedAt
                                ? new Date(user.updatedAt).toLocaleString()
                                : 'N/A'}
                        </p>
                    </div>
                </div>

                {/* Actions */}
                <div className="mt-8 flex justify-center sm:justify-end">
                    <button
                        onClick={() => setOpenModal(true)}
                        className="px-5 py-2.5 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-md transition-colors mr-5"
                    >
                        Edit Profile
                    </button>
                    <button
                        onClick={() => setShowChangePassword(true)}
                        className="px-4 py-2 border bg-blue-600 text-white font-medium border-blue-600 hover:bg-blue-500 rounded-md transition"
                    >
                        Change Password
                    </button>
                </div>
                {openModal && (
                    <Modal
                        title="Edit Profile"
                        onClose={() => setOpenModal(false)}
                        isOpen={openModal}
                    >
                        <EditProfileForm
                            user={user}
                            setUser={setUser}
                            onClose={() => setOpenModal(false)}
                        />
                    </Modal>
                )}

                {showChangePassword && (
                    <Modal
                        isOpen={showChangePassword}
                        onClose={() => setShowChangePassword(false)}
                        title="Change Password"
                    >
                        <ChangePasswordForm
                            onClose={() => setShowChangePassword(false)}
                        />
                    </Modal>
                )}
            </div>
        </div>
    );
};

export default ViewProfile;
