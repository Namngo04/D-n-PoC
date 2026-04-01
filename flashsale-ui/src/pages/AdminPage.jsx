import React, { useState, useEffect } from 'react';
import { productApi, inventoryApi, orderApi } from '../api';
import { Database, PlusCircle, RefreshCcw, Package, Search, Edit3 } from 'lucide-react';
import { useToast } from '../context/ToastContext';
import LoadingSpinner from '../components/LoadingSpinner';

const AdminPage = () => {
    const [sku, setSku] = useState('');
    const [qty, setQty] = useState(0);
    const [products, setProducts] = useState([]);
    const [loadingProducts, setLoadingProducts] = useState(false);
    const { showToast } = useToast();

    const fetchProducts = async () => {
        setLoadingProducts(true);
        try {
            const res = await productApi.getActive();
            setProducts(res.data);
        } catch (error) {
            showToast('Lỗi tải danh sách sản phẩm', 'error');
        } finally {
            setLoadingProducts(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleAddStock = async () => {
        if (!sku || qty <= 0) {
            showToast('Vui lòng nhập SKU và số lượng > 0', 'error');
            return;
        }
        try {
            await inventoryApi.addStock({ skuCode: sku, stock: parseInt(qty) });
            showToast('Đã nhập kho vật lý thành công!', 'success');
            setSku('');
            setQty(0);
        } catch (error) {
            showToast('Lỗi nhập kho!', 'error');
        }
    };

    const handleResetRedis = async () => {
        if (!sku || qty <= 0) {
            showToast('Vui lòng nhập SKU và số lượng cần nạp lại Redis', 'error');
            return;
        }
        try {
            const res = await orderApi.resetRedis(sku, qty);
            showToast(res.data || 'Nạp lại Redis thành công!', 'success');
        } catch (error) {
            showToast('Lỗi Reset Redis!', 'error');
        }
    };

    const selectProduct = (product) => {
        setSku(product.skuCode);
        setQty(100);
        showToast(`Đã chọn ${product.name}`, 'success');
    };

    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-3xl font-bold mb-8 flex items-center gap-3 text-gray-800 border-b pb-3">
                    <Database className="text-blue-600" /> HỆ THỐNG QUẢN TRỊ FLASH SALE
                </h1>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* Panel điều chỉnh kho */}
                    <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
                        <h2 className="text-xl font-bold mb-5 flex items-center gap-2 text-gray-700">
                            <Package size={22} /> Điều chỉnh tồn kho
                        </h2>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-600 mb-1">Mã SKU</label>
                                <input
                                    type="text"
                                    placeholder="Nhập mã SKU..."
                                    value={sku}
                                    className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                                    onChange={(e) => setSku(e.target.value)}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-600 mb-1">Số lượng</label>
                                <input
                                    type="number"
                                    placeholder="Số lượng..."
                                    value={qty}
                                    className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                                    onChange={(e) => setQty(e.target.value)}
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4 pt-4">
                                <button
                                    onClick={handleAddStock}
                                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition flex items-center justify-center gap-2 shadow-md"
                                >
                                    <PlusCircle size={18} /> NHẬP KHO VẬT LÝ
                                </button>
                                <button
                                    onClick={handleResetRedis}
                                    className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded-xl transition flex items-center justify-center gap-2 shadow-md"
                                >
                                    <RefreshCcw size={18} /> NẠP LẠI REDIS
                                </button>
                            </div>
                        </div>
                        <p className="mt-6 text-xs text-gray-400 text-center">
                            * Nạp lại Redis sẽ ghi đè tồn kho hiện tại trên bộ nhớ đệm.
                        </p>
                    </div>

                    {/* Danh sách sản phẩm */}
                    <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
                        <div className="flex justify-between items-center mb-5">
                            <h2 className="text-xl font-bold flex items-center gap-2 text-gray-700">
                                <Search size={22} /> Danh sách sản phẩm Flash Sale
                            </h2>
                            <button
                                onClick={fetchProducts}
                                className="text-blue-500 hover:text-blue-700 text-sm flex items-center gap-1"
                            >
                                <RefreshCcw size={14} /> Tải lại
                            </button>
                        </div>
                        {loadingProducts ? (
                            <div className="flex justify-center py-10">
                                <LoadingSpinner size={32} />
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200">
                                    <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                            SKU
                                        </th>
                                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                            Tên sản phẩm
                                        </th>
                                        <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">
                                            Giá flash
                                        </th>
                                        <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase">
                                            Thao tác
                                        </th>
                                    </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                    {products.map((p) => (
                                        <tr key={p.id} className="hover:bg-gray-50 transition">
                                            <td className="px-4 py-3 text-sm font-mono text-gray-600">{p.skuCode}</td>
                                            <td className="px-4 py-3 text-sm text-gray-800 max-w-xs truncate">
                                                {p.name}
                                            </td>
                                            <td className="px-4 py-3 text-sm text-right font-semibold text-red-500">
                                                ₫{p.flashSalePrice?.toLocaleString()}
                                            </td>
                                            <td className="px-4 py-3 text-center">
                                                <button
                                                    onClick={() => selectProduct(p)}
                                                    className="text-blue-600 hover:text-blue-800 text-xs font-medium flex items-center gap-1 mx-auto"
                                                >
                                                    <Edit3 size={14} /> Chọn
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminPage;