import { useNavigate, Link } from 'react-router-dom';
import { assets } from '../assets/assets.js';
const LayoutLandingPage = ({ children }) => {
    const navigate = useNavigate();
    return (
        <div className="min-h-screen flex flex-col">
            {/* Navbar */}
            <header className="flex justify-between items-center py-5 px-8 border-b bg-white/90 backdrop-blur-sm sticky top-0 z-50">
                <div
                    className="flex items-center gap-2 select-none"
                    onClick={() => navigate('/')}
                >
                    <img
                        src={assets.logo}
                        alt="Logo"
                        className="h-8 w-8 object-contain"
                    />
                    <span className="font-semibold text-lg text-gray-800">
                        Money Manager
                    </span>
                </div>
                <nav className="flex items-center gap-8 text-gray-700 font-medium">
                    <Link to="/" className="hover:text-purple-600 transition">
                        Home
                    </Link>
                    <Link
                        to="/about"
                        className="hover:text-purple-600 transition"
                    >
                        About us
                    </Link>
                    <Link
                        to="/contact"
                        className="hover:text-purple-600 transition"
                    >
                        Contact us
                    </Link>
                </nav>
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => navigate('/login')}
                        className="text-gray-700 hover:text-purple-600 transition"
                    >
                        Login
                    </button>
                    <button
                        onClick={() => navigate('/signup')}
                        className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-md transition"
                    >
                        Get Started
                    </button>
                </div>
            </header>
            <div className="mt-5 mb-5">{children}</div>
            {/* Footer */}
            <footer className="border-t py-6 text-center text-gray-500 text-sm">
                © {new Date().getFullYear()} Money Manager. All rights reserved.
            </footer>
        </div>
    );
};

export default LayoutLandingPage;
