import { XCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ActivationFailed = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-4">
            <div className="bg-white shadow-md border border-gray-100 rounded-2xl p-8 text-center max-w-md">
                <XCircle size={60} className="text-red-500 mx-auto mb-4" />
                <h2 className="text-2xl font-semibold text-gray-800 mb-2">
                    Activation Failed
                </h2>
                <p className="text-gray-600 mb-6">
                    The activation link is invalid or has already been used.
                </p>
                <button
                    onClick={() => navigate('/signup')}
                    className="px-5 py-2 bg-red-600 hover:bg-red-700 text-white rounded-md transition"
                >
                    Back to Register
                </button>
            </div>
        </div>
    );
};

export default ActivationFailed;
