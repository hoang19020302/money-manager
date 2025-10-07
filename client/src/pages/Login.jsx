import { useContext, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { assets } from '../assets/assets.js';
import Input from '../components/Input';
import { API_ENDPOINTS } from '../util/apiEndpoints.js';
import axiosConfig from '../util/axiosConfig.jsx';
import toast from 'react-hot-toast';
import { LoaderCircle, X } from 'lucide-react';
import { AppContext } from '../context/AppContext.jsx';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
    const [isRemember, setIsRemember] = useState(false);
    console.log(isRemember);

    const { reloadUser } = useContext(AppContext);

    const navigate = useNavigate();
    const location = useLocation();
    const from = location.state?.from?.pathname || '/dashboard';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const handleLogin = async (e) => {
        e.preventDefault();
        setError(null);
        setLoading(true);

        try {
            // ✅ Giả lập request API
            if (!email || !password) {
                throw new Error('Please fill in all fields.');
            }

            if (password.length < 6) {
                throw new Error('Password must be at least 6 characters.');
            }

            // Validate email
            if (!emailRegex.test(email)) {
                throw new Error('Please enter a valid email address.');
            }

            const response = await axiosConfig.post(API_ENDPOINTS.LOGIN, {
                email,
                password,
            });

            if (response.status === 200) {
                toast.success('Login successful.');
                const { accessToken, refreshToken } = response.data;

                if (accessToken && refreshToken) {
                    console.log('refreshToken', refreshToken);
                    localStorage.setItem('token', accessToken);
                    await reloadUser();
                    navigate(from, { replace: true });
                }
            }
        } catch (err) {
            console.log(err.message);
            setError(err.message || 'Something went wrong.');
            toast.error(err.message || 'Something went wrong.');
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

                    <form className="space-y-4" onSubmit={handleLogin}>
                        {/* Profile image */}
                        <div className="flex justify-center mb-6"></div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="md:col-span-2">
                                <Input
                                    label="Email"
                                    type="email"
                                    placeholder="you@example.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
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
                            {/* Them checkbox remember me */}
                            <div className="flex items-center mb-4">
                                <input
                                    type="checkbox"
                                    id="rememberMe"
                                    className="mr-2"
                                    onClick={(e) =>
                                        setIsRemember(e.target.checked)
                                    }
                                />
                                <label htmlFor="rememberMe" className="text-sm">
                                    Remember me
                                </label>
                            </div>
                        </div>

                        {/* Hiển thị error hoặc success */}
                        {error && (
                            <p className="text-sm text-red-500 text-center">
                                {error}
                            </p>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-full py-2 px-4 bg-purple-800 hover:bg-purple-700 text-white font-semibold rounded-md transition-colors duration-300 items-center justify-center gap-2 flex ${loading ? 'opacity-50 cursor-not-allowed' : ''
                                }`}
                        >
                            {loading ? (
                                <>
                                    <LoaderCircle
                                        className="animate-spin"
                                        size={20}
                                    />{' '}
                                    <span>Singing In...</span>
                                </>
                            ) : (
                                'Sign In'
                            )}
                        </button>

                        <p className="text-sm text-center text-gray-600 mt-4">
                            You not have an account?{' '}
                            <button
                                type="button"
                                onClick={() => navigate('/signup')}
                                className="text-blue-600 hover:underline"
                            >
                                Signup
                            </button>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Login;
