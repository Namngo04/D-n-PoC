import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { orderApi } from '../api';
import { ArrowLeft, Package, Truck, CheckCircle, Clock } from 'lucide-react';
import LoadingSpinner from '../components/LoadingSpinner';

const OrderDetailPage = () => {
    const { orderNumber } = useParams();
    const navigate = useNavigate();
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchOrder = async () => {
            try {
                // Gọi API lấy chi tiết đơn hàng
                const res = await orderApi.getOrderByNumber(orderNumber);
                setOrder(res.data);
            } catch (err) {
                console.error('Lỗi khi tải đơn hàng:', err);
                setError('Không thể tải thông tin đơn hàng');
            } finally {
                setLoading(false);
            }
        };

        if (orderNumber) {
            fetchOrder();
        }
    }, [orderNumber]);

    if (loading) return <LoadingSpinner />;
    if (error) return <div className="text-center text-red-500 py-10 font-medium">{error}</div>;
    if (!order) return <div className="text-center py-10 font-medium">Không tìm thấy đơn hàng</div>;

    const statusColor = {
        SUCCESS: 'text-green-600 bg-green-50',
        PENDING: 'text-yellow-600 bg-yellow-50',
        CANCELLED: 'text-red-600 bg-red-50',
    }[order.status] || 'text-gray-600 bg-gray-50';

    const statusIcon = {
        SUCCESS: <CheckCircle size={16} />,
        PENDING: <Clock size={16} />,
        CANCELLED: <Package size={16} />,
    }[order.status] || <Package size={16} />;

    return (
        <div className="bg-[#f5f5f5] min-h-screen pb-10">
            <div className="max-w-4xl mx-auto px-4 py-6">
                <button
                    onClick={() => navigate('/profile/orders')}
                    className="flex items-center gap-1 text-gray-500 hover:text-[#ee4d2d] font-bold mb-6 transition-colors"
                >
                    <ArrowLeft size={18} /> Quay lại danh sách đơn hàng
                </button>

                <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                    {/* Header */}
                    <div className="border-b p-6 bg-gray-50">
                        <div className="flex justify-between items-center flex-wrap gap-4">
                            <div>
                                <h1 className="text-2xl font-bold text-gray-800">Đơn hàng #{order.orderNumber}</h1>
                                <p className="text-gray-500 text-sm mt-1">
                                    Ngày đặt: {new Date(order.createdAt).toLocaleString('vi-VN')}
                                </p>
                            </div>
                            <div className={`px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2 ${statusColor}`}>
                                {statusIcon}
                                {order.status === 'SUCCESS' ? 'Thành công' : order.status === 'PENDING' ? 'Đang xử lý' : 'Đã hủy'}
                            </div>
                        </div>
                    </div>

                    {/* Thông tin người nhận */}
                    <div className="p-6 border-b">
                        <h2 className="font-bold text-lg mb-3 flex items-center gap-2">
                            <Truck size={20} /> Thông tin giao hàng
                        </h2>
                        <div className="grid md:grid-cols-2 gap-4">
                            <div>
                                <p className="text-gray-500 text-sm">Người nhận</p>
                                <p className="font-medium">{order.shippingAddress?.fullName || order.userId || 'Khách hàng'}</p>
                            </div>
                            <div>
                                <p className="text-gray-500 text-sm">Số điện thoại</p>
                                <p className="font-medium">{order.phone || 'Chưa cập nhật'}</p>
                            </div>
                            <div className="md:col-span-2">
                                <p className="text-gray-500 text-sm">Địa chỉ</p>
                                <p className="font-medium">{order.shippingAddress?.address || 'Chưa cập nhật'}</p>
                            </div>
                        </div>
                    </div>

                    {/* Danh sách sản phẩm */}
                    <div className="p-6">
                        <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
                            <Package size={20} /> Sản phẩm
                        </h2>
                        <div className="space-y-4">
                            {order.orderItems?.map((item) => (
                                <div key={item.id || item.skuCode} className="flex gap-4 border-b pb-4 last:border-0 last:pb-0">
                                    <img
                                        src={item.imageUrl || 'https://via.placeholder.com/80'}
                                        alt={item.skuCode}
                                        className="w-20 h-20 object-cover rounded-md border"
                                    />
                                    <div className="flex-1">
                                        <h3 className="font-medium">{item.productName || item.skuCode}</h3>
                                        <p className="text-gray-500 text-sm">Số lượng: {item.quantity}</p>
                                        <p className="text-red-500 font-bold">
                                            ₫{(item.priceAtPurchase || 0).toLocaleString()}
                                        </p>
                                    </div>
                                    <div className="text-right flex items-center">
                                        <p className="font-bold text-lg text-gray-800">
                                            ₫{((item.priceAtPurchase || 0) * (item.quantity || 1)).toLocaleString()}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Tổng tiền */}
                    <div className="border-t p-6 bg-gray-50">
                        <div className="flex justify-between items-center">
                            <span className="text-gray-600 font-medium">Tổng tiền</span>
                            <span className="text-2xl font-bold text-[#ee4d2d]">
                                ₫{(order.totalAmount || 0).toLocaleString()}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrderDetailPage;