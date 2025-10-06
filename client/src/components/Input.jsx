import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

const Input = ({ label, value, onChange, placeholder, type = 'text', isSelect, options }) => {
    const [showPassword, setShowPassword] = useState(false);

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };
    return (
        <div className="mb-4">
            <label className="text-[13px] text-slate-800 block mb-1">{label}</label>
            <div className="relative">
                {isSelect ? (
                    <select
                        className="w-full bg-transparent outline-none border border-gray-300 rounded-md py-2 px-3 pr-10 text-gray-700"
                        value={value}
                        onChange={(e) => onChange(e)}
                    >
                        {options.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                ) : (
                    <input
                        className="w-full bg-transparent outline-none border border-gray-300 rounded-md py-2 px-3 pr-10 text-gray-700"
                        type={type === 'password' ? (showPassword ? 'text' : 'password') : type}
                        placeholder={placeholder}
                        value={value}
                        onChange={(e) => onChange(e)}
                    />
                )}
                {type === 'password' && (
                    <span className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer">
                        {showPassword ? (
                            <Eye className="w-5 h-5 text-gray-500" onClick={togglePasswordVisibility} size={20} />
                        ) : (
                            <EyeOff className="w-5 h-5 text-gray-500" onClick={togglePasswordVisibility} size={20} />
                        )}
                    </span>
                )}
            </div>
        </div>
    );
};

export default Input;
