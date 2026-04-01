import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authApi } from '../api';

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        try {
            const saved = localStorage.getItem('flashsale_user');
            return saved ? JSON.parse(saved) : null;
        } catch {
            return null;
        }
    });
    const [isAppReady, setIsAppReady] = useState(false);

    const handleLogoutLocal = useCallback(() => {
        setUser(null);
        localStorage.removeItem('flashsale_user');
        setIsAppReady(true);
    }, []);

    useEffect(() => {
        let retryCount = 0;
        const maxRetries = 2;

        const verifySession = async () => {
            try {
                const res = await authApi.me();
                if (res.data?.email) {
                    const userData = {
                        name: res.data.name,
                        email: res.data.email,
                        avatar: res.data.picture,
                    };
                    setUser(userData);
                    localStorage.setItem('flashsale_user', JSON.stringify(userData));
                } else {
                    handleLogoutLocal();
                }
            } catch (error) {
                if (retryCount < maxRetries && error?.response?.status !== 401) {
                    retryCount++;
                    console.warn(`Retry session (${retryCount}/${maxRetries})...`);
                    setTimeout(verifySession, 800);
                } else {
                    handleLogoutLocal();
                }
            } finally {
                setIsAppReady(true);
            }
        };

        verifySession();
    }, [handleLogoutLocal]);

    const login = () => {
        window.location.href = 'http://localhost:8080/oauth2/authorization/google';
    };

    const logout = () => {
        handleLogoutLocal();
        window.location.href = 'http://localhost:8080/logout';
    };

    if (!isAppReady) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#f4f4f4]">
                <div className="animate-pulse flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-4 border-[#d70018] border-t-transparent rounded-full animate-spin" />
                    <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">
                        ĐANG KẾT NỐI ...
                    </p>
                </div>
            </div>
        );
    }

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};