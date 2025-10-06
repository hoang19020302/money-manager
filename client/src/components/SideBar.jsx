import { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { User } from 'lucide-react';
import { SIDE_BAR_DATA } from '../assets/assets';
import { useNavigate } from 'react-router-dom';

const SideBar = ({ activeMenu }) => {
    const { user } = useContext(AppContext);
    const navigate = useNavigate();
    return (
        <div className="w-64 h-[calc(100vh-61px)] bg-white border-gray-200/50 p-5 sticky top-[61px] z-20">
            <div className="flex flex-col items-center justify-center gap-3 mt-3 mb-7">
                {user?.profileImageUrl ? (
                    <img
                        src={user?.profileImageUrl || ''}
                        alt="Profile"
                        className="w-20 h-20 rounded-full bg-slate-400"
                    />
                ) : (
                    <User className="w-20 h-20 text-xl rounded-full bg-gray-100" />
                )}
                <h5 className="text-gray-950 font-medium leading-6">
                    {user?.fullName || 'N/A'}
                </h5>
            </div>
            {SIDE_BAR_DATA.map((item, index) => (
                <button
                    onClick={() => navigate(item.path)}
                    key={`menu__${index}`}
                    href={item.path}
                    className={`cursor-pointer w-full flex items-center gap-4 text-[15px] py-3 px-6 rounded-lg mb-3 hover:bg-gray-100 ${
                        activeMenu === item.label ? 'text-white bg-purple-700 hover:bg-purple-600' : ''
                    }`}
                >
                    <item.icon className="text-xl" />
                    <span>{item.label}</span>
                </button>
            ))}
        </div>
    );
};

export default SideBar;
