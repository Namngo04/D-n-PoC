import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { orderApi } from '../api';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../context/ToastContext';
import { MapPin, Loader2 } from 'lucide-react';

const CheckoutPage = () => {
    const { cart, getCartTotal, clearCart } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();
    const { showToast } = useToast();
    const [loading, setLoading] = useState(false);

    const handleConfirm = async () => {
        if (!user?.email) {
            showToast('Vui lòng đăng nhập!', 'error');
            return;
        }
        if (cart.length === 0) {
            showToast('Giỏ hàng trống', 'error');
            navigate('/');
            return;
        }

        setLoading(true);
        try {
            // Gửi từng item một (có thể thay bằng batch API nếu có)
            await Promise.all(
                cart.map((item) =>
                    orderApi.placeOrder({
                        skuCode: item.skuCode,
                        quantity: item.quantity,
                        price: item.flashSalePrice,
                        userId: user.email,
                    })
                )
            );
            showToast('Đặt hàng thành công!', 'success');
            clearCart();
            setTimeout(() => navigate('/profile/orders'), 1000);
        } catch (err) {
            console.error(err);
            showToast('Đặt hàng thất bại, vui lòng thử lại', 'error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-[#f5f5f5] min-h-screen py-10 px-4 font-sans">
            <div className="max-w-2xl mx-auto bg-white p-8 shadow-md rounded-sm border-t-4 border-[#ee4d2d]">
                <h1 className="text-xl font-bold mb-6 border-b pb-4 flex items-center gap-2 uppercase">
                    <MapPin className="text-[#ee4d2d]" /> Xác nhận đơn hàng
                </h1>
                <div className="mb-8 p-4 bg-gray-50 border rounded-sm">
                    <p className="font-bold text-gray-800">{user?.name}</p>
                    <p className="text-sm text-gray-500 italic">{user?.email}</p>
                </div>
                <div className="space-y-4">
                    {cart.map((item) => (
                        <div key={item.skuCode} className="flex justify-between text-sm font-medium">
              <span>
                {item.name} x{item.quantity}
              </span>
                            <span>₫{(item.flashSalePrice * item.quantity).toLocaleString()}</span>
                        </div>
                    ))}
                    <div className="border-t pt-4 flex justify-between text-xl font-black text-[#ee4d2d]">
                        <span>TỔNG TIỀN:</span>
                        <span>₫{getCartTotal().toLocaleString()}</span>
                    </div>
                </div>
                <button
                    onClick={handleConfirm}
                    disabled={loading}
                    className="w-full bg-[#ee4d2d] text-white py-4 mt-8 font-black uppercase rounded-sm shadow-lg hover:bg-[#d73211] transition-all flex items-center justify-center gap-2"
                >
                    {loading ? (
                        <>
                            <Loader2 className="animate-spin" size={20} /> ĐANG XỬ LÝ...
                        </>
                    ) : (
                        'ĐẶT HÀNG NGAY'
                    )}
                </button>
            </div>
        </div>
    );
};

export default CheckoutPage;