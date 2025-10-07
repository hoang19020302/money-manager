import { createContext, useEffect, useState } from 'react';
import axiosConfig from '../util/axiosConfig';
import { API_ENDPOINTS } from '../util/apiEndpoints';

// eslint-disable-next-line react-refresh/only-export-components
export const AppContext = createContext();

export const AppContextProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loadingUser, setLoadingUser] = useState(true);
    const clearUser = () => {
        setUser(null);
    };

    const reloadUser = async () => {
        try {
            const res = await axiosConfig.get(API_ENDPOINTS.PROFILE);
            setUser(res.data);
        } catch (error) {
            console.error(error.message);
        }
    };

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            const fetchUser = async () => {
                try {
                    const response = await axiosConfig.get(
                        API_ENDPOINTS.PROFILE,
                    );
                    console.log(response.data);
                    setUser(response.data);
                } catch (error) {
                    console.error(error.message);
                    clearUser();
                    localStorage.clear();
                } finally {
                    setLoadingUser(false);
                }
            };
            if (user === null) {
                fetchUser();
            }
        } else {
            setLoadingUser(false);
        }
    }, [user]);

    const contextValue = {
        user,
        setUser,
        clearUser,
        loadingUser,
        reloadUser,
    };

    return (
        <AppContext.Provider value={contextValue}>
            {children}
        </AppContext.Provider>
    );
};
