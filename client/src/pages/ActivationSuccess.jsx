import { CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ActivationSuccess = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-4">
            <div className="bg-white shadow-md border border-gray-100 rounded-2xl p-8 text-center max-w-md">
                <CheckCircle
                    size={60}
                    className="text-green-500 mx-auto mb-4"
                />
                <h2 className="text-2xl font-semibold text-gray-800 mb-2">
                    Account Activated!
                </h2>
                <p className="text-gray-600 mb-6">
                    Your account has been successfully activated. You can now
                    log in.
                </p>
                <button
                    onClick={() => navigate('/login')}
                    className="px-5 py-2 bg-green-600 hover:bg-green-700 text-white rounded-md transition"
                >
                    Go to Login
                </button>
            </div>
        </div>
    );
};

export default ActivationSuccess;
