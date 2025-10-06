import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

const Settings = () => {
  const [isDarkMode, setIsDarkMode] = useState(
    localStorage.getItem('theme') === 'dark'
  );

  useEffect(() => {
    const root = window.document.documentElement;

    if (isDarkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300 flex flex-col items-center justify-center p-6">
      <h1 className="text-3xl font-semibold mb-6">Settings</h1>

      <div className="flex items-center gap-4">
        {/* Icon */}
        {isDarkMode ? (
          <Moon size={24} className="text-purple-400" />
        ) : (
          <Sun size={24} className="text-yellow-500" />
        )}

        {/* Toggle Switch */}
        <button
          onClick={() => setIsDarkMode(!isDarkMode)}
          className={`relative inline-flex h-6 w-12 items-center rounded-full transition-colors ${
            isDarkMode ? 'bg-purple-600' : 'bg-gray-300'
          }`}
        >
          <span
            className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${
              isDarkMode ? 'translate-x-6' : 'translate-x-1'
            }`}
          />
        </button>

        <span className="text-lg font-medium">
          {isDarkMode ? 'Dark Mode' : 'Light Mode'}
        </span>
      </div>
    </div>
  );
};

export default Settings;
