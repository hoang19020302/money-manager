import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { assets } from '../assets/assets.js';
import Input from '../components/Input';
import { API_ENDPOINTS } from '../util/apiEndpoints.js';
import axiosConfig from '../util/axiosConfig';
import toast from 'react-hot-toast';
import { LoaderCircle, X } from 'lucide-react';
import ProfilePhotoSelector from '../components/ProfilePhotoSelector';
import uploadProfileImage from '../util/uploadProfileImage';

const Signup = () => {
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false);
    const [loading, setLoading] = useState(false);
    const [profilePhoto, setProfilePhoto] = useState(null);

    const navigate = useNavigate();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const handleSignup = async (e) => {
        e.preventDefault();
        let profileImageUrl = null;
        setError(null);
        setSuccess(false);
        setLoading(true);

        try {
            if (profilePhoto) {
                const imageUrl = await uploadProfileImage(profilePhoto);
                profileImageUrl = imageUrl || '';
            }
            // ✅ Giả lập request API
            if (!fullName.trim() || !email.trim() || !password.trim()) {
                throw new Error('Please fill in all fields.');
            }

            if (password.length < 6) {
                throw new Error('Password must be at least 6 characters.');
            }

            // Validate email
            if (!emailRegex.test(email)) {
                throw new Error('Please enter a valid email address.');
            }

            // Ví dụ: gọi API thật
            const response = await axiosConfig.post(API_ENDPOINTS.REGISTER, {
                fullName,
                email,
                password,
                profileImageUrl,
            });
            if (response.status === 201) {
                toast.success('Profile created successfully.');
                setSuccess(true);
                navigate('/login');
            }
        } catch (err) {
            setError(err.message || 'Something went wrong.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="h-screen w-full relative flex items-center justify-center overflow-hidden">
            {/* Background image */}
            <img
                src={assets.login_bg}
                alt="Background"
                className="absolute inset-0 w-full h-full object-cover filter blur-sm"
            />

            <div className="relative z-10 w-full max-w-lg px-6">
                <div className="bg-white bg-opacity-95 backdrop-blur-sm rounded-lg shadow-2xl p-8 max-h-[90vh] overflow-y-auto">
                    {/* Them nut X voi icon tu lucide-react o goc phai */}
                    <X
                        onClick={() => navigate('/')}
                        className="w-6 h-6 absolute top-4 right-4 cursor-pointer"
                    />
                    <h3 className="text-2xl font-semibold text-black text-center mb-2">
                        Create An Account
                    </h3>
                    <p className="text-sm text-slate-700 text-center mb-8">
                        Start tracking your spendings by joining with us.
                    </p>

                    <form className="space-y-4" onSubmit={handleSignup}>
                        {/* Profile image */}
                        <div className="flex justify-center mb-6">
                            <ProfilePhotoSelector
                                image={profilePhoto}
                                setImage={setProfilePhoto}
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Input
                                label="Full Name"
                                type="text"
                                placeholder="John Doe"
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                            />
                            <Input
                                label="Email"
                                type="email"
                                placeholder="you@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                            <div className="md:col-span-2">
                                <Input
                                    label="Password"
                                    type="password"
                                    placeholder="********"
                                    value={password}
                                    onChange={(e) =>
                                        setPassword(e.target.value)
                                    }
                                />
                            </div>
                        </div>

                        {/* Hiển thị error hoặc success */}
                        {error && (
                            <p className="text-sm text-red-500 text-center">
                                {error}
                            </p>
                        )}
                        {success && (
                            <p className="text-sm text-green-600 text-center">
                                Account created successfully! Redirecting...
                            </p>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-full py-2 px-4 bg-purple-800 hover:bg-purple-700 text-white font-semibold rounded-md transition-colors duration-300 items-center justify-center gap-2 flex ${
                                loading ? 'opacity-50 cursor-not-allowed' : ''
                            }`}
                        >
                            {loading ? (
                                <>
                                    <LoaderCircle
                                        className="animate-spin"
                                        size={20}
                                    />{' '}
                                    <span>Singing Up...</span>
                                </>
                            ) : (
                                'Sign Up'
                            )}
                        </button>

                        <p className="text-sm text-center text-gray-600 mt-4">
                            Already have an account?{' '}
                            <button
                                type="button"
                                onClick={() => navigate('/login')}
                                className="text-blue-600 hover:underline"
                            >
                                Login
                            </button>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Signup;
