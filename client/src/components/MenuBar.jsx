import { useState, useRef, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, X, User, LogOut, Settings } from 'lucide-react';
import { AppContext } from '../context/AppContext';
import { assets } from '../assets/assets';
import SideBar from './SideBar';

const Menubar = ({ activeMenu }) => {
    const [openSideMenu, setOpenSideMenu] = useState(false);
    const [showDropdown, setShowDropdown] = useState(false);
    const dropdownRef = useRef(null);
    const { user, clearUser } = useContext(AppContext);
    const navigate = useNavigate();

    const toggleDropdown = () => setShowDropdown(!showDropdown);

    // Ẩn dropdown khi click ngoài vùng
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(e.target)
            ) {
                setShowDropdown(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () =>
            document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleLogout = () => {
        localStorage.clear();
        clearUser();
        setShowDropdown(false);
        //navigate('/');
    };

    return (
        <>
            {/* Navbar */}
            <div className="flex items-center justify-between gap-5 bg-white border border-b border-gray-200/50 backdrop-blur-[2px] py-4 px-4 sm:px-7 sticky top-0 z-30 shadow-sm">
                {/* Left side: Toggle menu */}
                <div className="flex items-center gap-5">
                    <button
                        onClick={() => setOpenSideMenu(true)}
                        className="text-gray-700 hover:text-purple-600 transition-colors block lg:hidden"
                    >
                        {user?.profileImageUrl ? (
                            <img
                                src={user?.profileImageUrl}
                                alt="Profile"
                                className="w-10 h-10 rounded-full object-cover"
                            />
                        ) : (
                            <Menu className="text-2xl" />
                        )}
                    </button>

                    {/* Logo */}
                    <div
                        className="flex items-center gap-2 select-none cursor-pointer"
                        onClick={() => navigate('/dashboard')}
                    >
                        <img
                            src={assets.logo}
                            alt="logo"
                            className="h-10 w-10 object-contain"
                        />
                        <span className="text-lg font-medium text-black truncate">
                            Money Manager
                        </span>
                    </div>
                </div>

                {/* Right side: Avatar dropdown */}
                <div className="relative" ref={dropdownRef}>
                    <button
                        onClick={toggleDropdown}
                        className="flex items-center justify-center w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
                    >
                        {user?.profileImageUrl ? (
                            <img
                                src={user?.profileImageUrl}
                                alt="Profile"
                                className="w-10 h-10 rounded-full object-cover"
                            />
                        ) : (
                            <User className="text-purple-500 cursor-pointer" />
                        )}
                    </button>

                    {showDropdown && (
                        <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-100 overflow-hidden animate-fadeIn">
                            {/* User info */}
                            <div className="px-4 py-3 border-b border-gray-100 flex items-center gap-3">
                                <div className="flex items-center justify-center w-8 h-8 bg-gray-100 rounded-full">
                                    <User className="w-8 h-4 text-purple-600" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-800 mb-1">
                                        {user?.name || 'Guest User'}
                                    </p>
                                    <p className="text-xs text-gray-500 mb-1">
                                        {user?.email || 'guest@example.com'}
                                    </p>
                                </div>
                            </div>

                            {/* Menu actions */}
                            <div className="py-2">
                                <button
                                    onClick={() => navigate('/profile')}
                                    className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2 cursor-pointer"
                                >
                                    <User
                                        size={16}
                                        className="text-purple-500"
                                    />{' '}
                                    Profile
                                </button>
                                <button
                                    onClick={() => navigate('/settings')}
                                    className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2 cursor-pointer"
                                >
                                    <Settings
                                        size={16}
                                        className="text-purple-500"
                                    />{' '}
                                    Settings
                                </button>
                                <button
                                    onClick={handleLogout}
                                    className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2 cursor-pointer"
                                >
                                    <LogOut
                                        size={16}
                                        className="text-purple-500"
                                    />{' '}
                                    Logout
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* 🔹 Overlay */}
            <div
                className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-20 transition-opacity duration-300 ${
                    openSideMenu ? 'opacity-100 visible' : 'opacity-0 invisible'
                }`}
                onClick={() => setOpenSideMenu(false)}
            ></div>

            {/* 🔹 OffCanvas Side menu */}
            <div
                className={`fixed inset-y-0 left-0 w-64 bg-white shadow-lg z-30 transform transition-transform duration-300 ease-in-out ${
                    openSideMenu ? 'translate-x-0' : '-translate-x-full'
                }`}
            >
                <div className="flex items-center justify-between p-4 border-b border-gray-200">
                    <h2 className="text-lg font-medium text-gray-800">Menu</h2>
                    <button
                        onClick={() => setOpenSideMenu(false)}
                        className="text-gray-600 hover:text-purple-600 transition"
                    >
                        <X size={22} />
                    </button>
                </div>
                <SideBar activeMenu={activeMenu} />
            </div>
        </>
    );
};

export default Menubar;
