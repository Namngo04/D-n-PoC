import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Zap, LayoutDashboard, Home, LogOut, Package } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
    const { user, logout } = useAuth();
    const { getCartCount } = useCart();
    const location = useLocation();

    const isActive = (path) =>
        location.pathname === path ? 'text-[#ee4d2d]' : 'text-gray-600 hover:text-[#ee4d2d]';

    return (
        <nav className="bg-white border-b sticky top-0 z-50 px-6 py-3 flex justify-between items-center shadow-sm">
            <Link to="/" className="text-2xl font-black text-[#ee4d2d] flex items-center gap-1">
                <Zap size={24} fill="currentColor" /> FLASHSALE
            </Link>

            <div className="flex items-center gap-6">
                <Link to="/" className={`text-sm font-bold transition ${isActive('/')}`}>
                    TRANG CHỦ
                </Link>
                {user && (
                    <Link to="/profile/orders" className={`text-sm font-bold transition ${isActive('/profile/orders')}`}>
                        ĐƠN MUA
                    </Link>
                )}

                <Link to="/cart" className="relative hover:text-[#ee4d2d] transition">
                    <ShoppingCart size={24} />
                    {getCartCount() > 0 && (
                        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold rounded-full px-1 min-w-[18px] text-center">
              {getCartCount()}
            </span>
                    )}
                </Link>

                {user ? (
                    <div className="flex items-center gap-3">
                        <span className="text-sm text-gray-600">{user.name}</span>
                        <button
                            onClick={logout}
                            className="text-sm font-bold text-gray-500 hover:text-[#ee4d2d] transition flex items-center gap-1"
                        >
                            <LogOut size={16} /> ĐĂNG XUẤT
                        </button>
                    </div>
                ) : (
                    <button
                        onClick={() => (window.location.href = 'http://localhost:8080/oauth2/authorization/google')}
                        className="text-sm font-bold text-[#ee4d2d] hover:underline"
                    >
                        ĐĂNG NHẬP
                    </button>
                )}

                {user?.email === 'admin@example.com' && (
                    <Link to="/admin" className="text-gray-400 hover:text-[#ee4d2d] transition">
                        <LayoutDashboard size={20} />
                    </Link>
                )}
            </div>
        </nav>
    );
};

export default Navbar;