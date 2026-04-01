import React from 'react';
import { useNavigate } from 'react-router-dom';
import { PackageCheck, ChevronRight } from 'lucide-react';

const OrdersPanel = ({ orders }) => {
    const navigate = useNavigate();

    const getStatusBadge = (status) => {
        const statusMap = {
            SUCCESS: { text: 'Thành công', class: 'bg-green-100 text-green-700' },
            PENDING: { text: 'Đang xử lý', class: 'bg-yellow-100 text-yellow-700' },
            CANCELLED: { text: 'Đã hủy', class: 'bg-red-100 text-red-700' },
        };
        const s = statusMap[status] || { text: status, class: 'bg-gray-100 text-gray-700' };
        return <span className={`text-xs px-2 py-1 rounded-full ${s.class}`}>{s.text}</span>;
    };

    return (
        <div>
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <PackageCheck className="text-[#ee4d2d]" /> Đơn hàng của tôi
            </h2>
            {!orders || orders.length === 0 ? (
                <div className="text-center py-10 text-gray-400">Chưa có đơn hàng nào</div>
            ) : (
                <div className="space-y-4">
                    {orders.map((order) => (
                        <div
                            key={order.id}
                            onClick={() => navigate(`/profile/orders/${order.orderNumber}`)}
                            className="p-5 border rounded-lg shadow-sm hover:shadow-md transition bg-white cursor-pointer"
                        >
                            <div className="flex justify-between items-start flex-wrap gap-2">
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-2">
                                        <span className="font-bold text-gray-700">Mã đơn: {order.orderNumber}</span>
                                        {getStatusBadge(order.status)}
                                    </div>
                                    <p className="text-sm text-gray-500">
                                        Ngày đặt: {new Date(order.createdAt).toLocaleString('vi-VN')}
                                    </p>
                                    <div className="mt-2 text-sm text-gray-500">
                                        {order.orderItems?.length} sản phẩm
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-red-500 font-bold text-lg">
                                        ₫{order.totalAmount?.toLocaleString()}
                                    </p>
                                    <ChevronRight size={18} className="text-gray-400 ml-auto mt-2" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default OrdersPanel;