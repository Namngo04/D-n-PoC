import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { User, ClipboardList, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const ProfileLayout = () => {
    const { logout } = useAuth();
    const location = useLocation();

    const isActive = (path) => location.pathname === path || location.pathname.startsWith(path + '/');

    return (
        <div className="bg-[#f5f5f5] min-h-screen py-8 px-4 max-w-6xl mx-auto flex flex-col md:flex-row gap-8">
            <div className="w-full md:w-64 bg-white p-4 shadow-sm h-fit rounded-lg">
                <Link
                    to="/profile"
                    className={`block p-3 font-bold rounded-md transition ${
                        isActive('/profile') && !location.pathname.includes('/orders')
                            ? 'bg-red-50 text-red-500'
                            : 'hover:bg-gray-100 text-gray-700'
                    }`}
                >
                    <User size={16} className="inline mr-2" /> Hồ sơ
                </Link>
                <Link
                    to="/profile/orders"
                    className={`block p-3 font-bold rounded-md transition ${
                        isActive('/profile/orders')
                            ? 'bg-red-50 text-red-500'
                            : 'hover:bg-gray-100 text-gray-700'
                    }`}
                >
                    <ClipboardList size={16} className="inline mr-2" /> Đơn mua
                </Link>
                <button
                    onClick={logout}
                    className="w-full text-left p-3 font-bold text-gray-500 hover:bg-gray-100 rounded-md transition"
                >
                    <LogOut size={16} className="inline mr-2" /> Đăng xuất
                </button>
            </div>
            <div className="flex-1 bg-white p-8 shadow-sm rounded-lg">
                <Outlet />
            </div>
        </div>
    );
};

export default ProfileLayout;