import React from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { Trash2, ShoppingBag, ArrowRight, ChevronLeft, Minus, Plus } from 'lucide-react';

const CartPage = () => {
    const { cart, removeItem, getCartTotal, getCartCount, updateQuantity } = useCart();
    const navigate = useNavigate();

    if (cart.length === 0) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-white p-4">
                <ShoppingBag size={80} className="text-gray-200 mb-4" />
                <h2 className="text-xl font-bold text-gray-700 uppercase">Giỏ hàng trống trơn</h2>
                <button
                    onClick={() => navigate('/')}
                    className="mt-6 bg-[#d70018] text-white px-10 py-3 font-bold rounded-lg shadow-lg hover:bg-[#b50014] transition"
                >
                    TIẾP TỤC MUA SẮM
                </button>
            </div>
        );
    }

    return (
        <div className="bg-[#f4f4f4] min-h-screen py-10 px-4 font-sans">
            <div className="max-w-5xl mx-auto">
                <button
                    onClick={() => navigate('/')}
                    className="flex items-center gap-1 text-gray-500 mb-6 hover:text-[#d70018] font-bold"
                >
                    <ChevronLeft size={18} /> Tiếp tục mua thêm
                </button>
                <div className="grid md:grid-cols-3 gap-6">
                    <div className="md:col-span-2 space-y-4">
                        <h1 className="text-xl font-black uppercase text-gray-800 tracking-tight">
                            Giỏ hàng của bạn ({getCartCount()})
                        </h1>
                        {cart.map((item) => (
                            <div
                                key={item.skuCode}
                                className="bg-white p-5 flex gap-6 shadow-sm rounded-xl items-center border border-gray-100"
                            >
                                <img
                                    src={item.imageUrl}
                                    className="w-24 h-24 object-cover border rounded-lg"
                                    alt={item.name}
                                />
                                <div className="flex-1">
                                    <h3 className="font-bold text-gray-800 line-clamp-2">{item.name}</h3>
                                    <div className="text-[#d70018] font-black text-xl mt-2">
                                        ₫{item.flashSalePrice.toLocaleString()}
                                    </div>
                                    <div className="flex items-center mt-3 border w-fit rounded-lg overflow-hidden bg-gray-50 shadow-inner">
                                        <button
                                            onClick={() => updateQuantity(item.skuCode, Math.max(1, item.quantity - 1))}
                                            className="p-1 px-3 border-r hover:bg-gray-100"
                                        >
                                            <Minus size={14} />
                                        </button>
                                        <span className="w-10 text-center font-bold">{item.quantity}</span>
                                        <button
                                            onClick={() => updateQuantity(item.skuCode, item.quantity + 1)}
                                            className="p-1 px-3 border-l hover:bg-gray-100"
                                        >
                                            <Plus size={14} />
                                        </button>
                                    </div>
                                </div>
                                <button
                                    onClick={() => removeItem(item.skuCode)}
                                    className="text-gray-300 hover:text-red-600 transition-colors"
                                >
                                    <Trash2 size={24} />
                                </button>
                            </div>
                        ))}
                    </div>
                    <div className="bg-white p-8 shadow-xl h-fit border-t-8 border-[#d70018] rounded-xl sticky top-24">
                        <h2 className="font-black text-lg mb-6 uppercase tracking-tighter border-b pb-4 text-gray-800">
                            Thanh toán
                        </h2>
                        <div className="space-y-4 text-sm font-medium">
                            <div className="flex justify-between text-gray-500">
                                <span>Tiền hàng</span>
                                <span>₫{getCartTotal().toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between text-gray-500">
                                <span>Vận chuyển</span>
                                <span className="text-green-600 font-bold uppercase underline">Miễn phí</span>
                            </div>
                            <div className="flex justify-between font-black text-2xl text-[#d70018] border-t pt-6">
                                <span>Tổng:</span>
                                <span>₫{getCartTotal().toLocaleString()}</span>
                            </div>
                        </div>
                        <button
                            onClick={() => navigate('/checkout')}
                            className="w-full bg-[#d70018] text-white py-4 mt-8 font-black uppercase rounded-xl shadow-lg hover:shadow-red-200 flex items-center justify-center gap-2 active:scale-95 transition-all tracking-widest"
                        >
                            Chốt đơn ngay <ArrowRight size={20} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CartPage;