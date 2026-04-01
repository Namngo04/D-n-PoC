import React, { useState, useEffect, useMemo } from 'react';
import { productApi, inventoryApi, orderApi } from '../api';
import { useNavigate } from 'react-router-dom';
import {
    Zap, Filter, Smartphone, Laptop, Headphones,
    Watch, Home, Search, ChevronLeft, ChevronRight,
    ShoppingCart, Star
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import LoadingSpinner from '../components/LoadingSpinner';

// Ánh xạ icon từ string sang component
const iconMap = {
    Smartphone: Smartphone,
    Laptop: Laptop,
    Headphones: Headphones,
    Watch: Watch,
    Home: Home
};

const ITEMS_PER_PAGE = 12;

const HomePage = () => {
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const { showToast } = useToast();

    // State
    const [allProducts, setAllProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedCategory, setSelectedCategory] = useState('ALL');
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [timeLeft, setTimeLeft] = useState(null);

    // Lấy dữ liệu
    useEffect(() => {
        const loadData = async () => {
            try {
                const [prodRes, cateRes] = await Promise.all([
                    productApi.getActive(),
                    productApi.getCategories()
                ]);

                // Xử lý danh mục unique theo code
                const uniqueCats = Array.from(
                    new Map(cateRes.data.map(cat => [cat.code, cat])).values()
                );
                setCategories(uniqueCats);

                // Lấy thông tin tồn kho và số lượng đã bán cho từng sản phẩm
                const productList = prodRes.data;
                const fullData = await Promise.all(
                    productList.map(async (p) => {
                        const [stockRes, soldRes] = await Promise.all([
                            inventoryApi.getStock(p.skuCode).catch(() => ({ data: 0 })),
                            orderApi.getSoldCount(p.skuCode).catch(() => ({ data: 0 }))
                        ]);
                        return { ...p, stock: stockRes.data, soldCount: soldRes.data };
                    })
                );
                setAllProducts(fullData);
            } catch (err) {
                console.error(err);
                showToast('Không thể tải dữ liệu', 'error');
            } finally {
                setLoading(false);
            }
        };
        loadData();
    }, [showToast]);

    // Tính thời gian flash sale kết thúc sớm nhất
    useEffect(() => {
        if (!allProducts.length) return;
        const activeSales = allProducts.filter(p => p.flashSaleEndTime && new Date(p.flashSaleEndTime) > new Date());
        if (activeSales.length === 0) {
            setTimeLeft(null);
            return;
        }
        const earliestEnd = new Date(Math.min(...activeSales.map(p => new Date(p.flashSaleEndTime))));

        const updateTimer = () => {
            const now = new Date();
            const diff = earliestEnd - now;
            if (diff <= 0) {
                setTimeLeft(null);
                return;
            }
            const hours = Math.floor(diff / (1000 * 60 * 60));
            const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((diff % (1000 * 60)) / 1000);
            setTimeLeft({ hours, minutes, seconds });
        };
        updateTimer();
        const interval = setInterval(updateTimer, 1000);
        return () => clearInterval(interval);
    }, [allProducts]);

    // Lọc sản phẩm theo danh mục và từ khóa
    const filteredProducts = useMemo(() => {
        return allProducts.filter(p => {
            const matchCate = selectedCategory === 'ALL' || p.category === selectedCategory;
            const matchSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
            return matchCate && matchSearch;
        });
    }, [allProducts, selectedCategory, searchTerm]);

    // Phân trang
    const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
    const paginatedProducts = useMemo(() => {
        const start = (currentPage - 1) * ITEMS_PER_PAGE;
        return filteredProducts.slice(start, start + ITEMS_PER_PAGE);
    }, [filteredProducts, currentPage]);

    // Reset trang khi thay đổi bộ lọc
    useEffect(() => {
        setCurrentPage(1);
    }, [selectedCategory, searchTerm]);

    const handleAddToCart = (product, e) => {
        e.stopPropagation();
        addToCart(product, 1);
        showToast('Đã thêm vào giỏ hàng!', 'success');
    };

    if (loading) {
        return (
            <div className="min-h-screen flex justify-center items-center bg-white">
                <LoadingSpinner size={48} />
            </div>
        );
    }

    return (
        <div className="bg-[#f5f5f5] min-h-screen font-sans">
            {/* Hero Banner */}
            <div className="bg-gradient-to-r from-[#ee4d2d] to-[#ff6a3d] py-12 px-4 text-white shadow-xl">
                <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center gap-4 uppercase font-black italic">
                        <div className="bg-white p-2 rounded-xl text-[#ee4d2d] shadow-2xl animate-pulse">
                            <Zap fill="currentColor" size={32} />
                        </div>
                        <h1 className="text-5xl tracking-tighter drop-shadow-md">Flash Sale</h1>
                    </div>
                    {timeLeft ? (
                        <div className="bg-black/30 backdrop-blur-sm px-6 py-3 rounded-2xl font-mono font-bold text-2xl tracking-widest border border-white/20 shadow-lg">
                            {String(timeLeft.hours).padStart(2, '0')}:
                            {String(timeLeft.minutes).padStart(2, '0')}:
                            {String(timeLeft.seconds).padStart(2, '0')}
                        </div>
                    ) : (
                        <div className="bg-black/30 px-6 py-3 rounded-2xl font-bold text-lg">
                            ĐANG DIỄN RA
                        </div>
                    )}
                </div>
            </div>

            <div className="max-w-6xl mx-auto py-8 px-4 grid lg:grid-cols-12 gap-8">
                {/* Sidebar */}
                <aside className="lg:col-span-3 space-y-6">
                    {/* Search Box */}
                    <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                            <input
                                type="text"
                                placeholder="Tìm kiếm sản phẩm..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ee4d2d] focus:border-transparent"
                            />
                        </div>
                    </div>

                    {/* Categories */}
                    <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                        <h3 className="font-bold text-gray-800 text-sm mb-4 flex items-center gap-2">
                            <Filter size={16} /> DANH MỤC
                        </h3>
                        <div className="space-y-1">
                            <button
                                onClick={() => setSelectedCategory('ALL')}
                                className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                                    selectedCategory === 'ALL'
                                        ? 'bg-red-50 text-[#ee4d2d] border-l-4 border-[#ee4d2d]'
                                        : 'text-gray-600 hover:bg-gray-50'
                                }`}
                            >
                                Tất cả sản phẩm
                            </button>
                            {categories.map((cat) => {
                                const IconComp = iconMap[cat.icon] || Smartphone;
                                return (
                                    <button
                                        key={cat.code}
                                        onClick={() => setSelectedCategory(cat.code)}
                                        className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                                            selectedCategory === cat.code
                                                ? 'bg-red-50 text-[#ee4d2d] border-l-4 border-[#ee4d2d]'
                                                : 'text-gray-600 hover:bg-gray-50'
                                        }`}
                                    >
                                        <IconComp size={16} />
                                        {cat.name}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Kết quả tìm kiếm */}
                    <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 text-sm text-gray-500">
                        Tìm thấy <span className="font-bold text-[#ee4d2d]">{filteredProducts.length}</span> sản phẩm
                    </div>
                </aside>

                {/* Product Grid */}
                <main className="lg:col-span-9">
                    {filteredProducts.length === 0 ? (
                        <div className="bg-white rounded-xl p-12 text-center text-gray-400">
                            Không tìm thấy sản phẩm phù hợp
                        </div>
                    ) : (
                        <>
                            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                                {paginatedProducts.map((product) => {
                                    const discountPercent = Math.round(
                                        (1 - product.flashSalePrice / product.originalPrice) * 100
                                    );
                                    const soldPercent = Math.min(
                                        100,
                                        Math.round((product.soldCount / (product.stock + product.soldCount)) * 100)
                                    ) || 0;
                                    return (
                                        <div
                                            key={product.id}
                                            onClick={() => navigate(`/product/${product.id}`)}
                                            className="bg-white group rounded-xl shadow-sm hover:shadow-2xl transition-all duration-300 cursor-pointer overflow-hidden border border-gray-100 hover:-translate-y-1"
                                        >
                                            <div className="relative aspect-square overflow-hidden bg-gray-50">
                                                <img
                                                    src={product.imageUrl}
                                                    alt={product.name}
                                                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                                                />
                                                {discountPercent > 0 && (
                                                    <div className="absolute top-2 right-2 bg-gradient-to-r from-red-500 to-[#ee4d2d] text-white text-[10px] font-bold px-2 py-1 rounded-full shadow-md">
                                                        -{discountPercent}%
                                                    </div>
                                                )}
                                            </div>
                                            <div className="p-3">
                                                <h3 className="text-sm font-medium text-gray-800 line-clamp-2 min-h-[2.5rem]">
                                                    {product.name}
                                                </h3>
                                                <div className="flex items-center gap-1 mt-1">
                                                    <div className="flex text-orange-400">
                                                        {[...Array(5)].map((_, i) => (
                                                            <Star key={i} size={12} fill="currentColor" />
                                                        ))}
                                                    </div>
                                                    <span className="text-[10px] text-gray-400">
                                                        ({product.soldCount})
                                                    </span>
                                                </div>
                                                <div className="mt-2">
                                                    <div className="text-red-500 font-bold text-base">
                                                        ₫{product.flashSalePrice.toLocaleString()}
                                                    </div>
                                                    <div className="text-gray-400 text-xs line-through">
                                                        ₫{product.originalPrice.toLocaleString()}
                                                    </div>
                                                </div>
                                                {/* Sold progress bar */}
                                                <div className="mt-2 relative h-3 bg-gray-100 rounded-full overflow-hidden">
                                                    <div
                                                        className="absolute h-full bg-gradient-to-r from-orange-400 to-red-500 rounded-full"
                                                        style={{ width: `${soldPercent}%` }}
                                                    />
                                                    <span className="absolute inset-0 flex items-center justify-center text-[8px] font-bold text-white drop-shadow">
                                                        Đã bán {product.soldCount}
                                                    </span>
                                                </div>
                                                <button
                                                    onClick={(e) => handleAddToCart(product, e)}
                                                    className="mt-3 w-full py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold rounded-lg flex items-center justify-center gap-1 transition"
                                                >
                                                    <ShoppingCart size={12} /> Thêm vào giỏ
                                                </button>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Pagination */}
                            {totalPages > 1 && (
                                <div className="flex justify-center mt-8 gap-2">
                                    <button
                                        onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                                        disabled={currentPage === 1}
                                        className="px-3 py-2 rounded-lg bg-white border border-gray-200 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition"
                                    >
                                        <ChevronLeft size={18} />
                                    </button>
                                    {[...Array(totalPages)].map((_, i) => {
                                        const page = i + 1;
                                        if (
                                            page === 1 ||
                                            page === totalPages ||
                                            (page >= currentPage - 1 && page <= currentPage + 1)
                                        ) {
                                            return (
                                                <button
                                                    key={page}
                                                    onClick={() => setCurrentPage(page)}
                                                    className={`px-3 py-2 rounded-lg border transition ${
                                                        currentPage === page
                                                            ? 'bg-[#ee4d2d] text-white border-[#ee4d2d]'
                                                            : 'bg-white border-gray-200 hover:bg-gray-50'
                                                    }`}
                                                >
                                                    {page}
                                                </button>
                                            );
                                        }
                                        if (page === currentPage - 2 || page === currentPage + 2) {
                                            return <span key={page} className="px-2">...</span>;
                                        }
                                        return null;
                                    })}
                                    <button
                                        onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                                        disabled={currentPage === totalPages}
                                        className="px-3 py-2 rounded-lg bg-white border border-gray-200 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition"
                                    >
                                        <ChevronRight size={18} />
                                    </button>
                                </div>
                            )}
                        </>
                    )}
                </main>
            </div>
        </div>
    );
};

export default HomePage;