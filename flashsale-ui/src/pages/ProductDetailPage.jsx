import React, { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { productApi, inventoryApi, reviewApi } from '../api';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import {
    ShoppingCart,
    ArrowLeft,
    Minus,
    Plus,
    ShieldCheck,
    Truck,
    Star,
    Clock,
    Zap,
} from 'lucide-react';
import LoadingSpinner from '../components/LoadingSpinner';

const ProductDetailPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const { showToast } = useToast();

    const [product, setProduct] = useState(null);
    const [stock, setStock] = useState(0);
    const [qty, setQty] = useState(1);
    const [loading, setLoading] = useState(true);
    const [relatedProducts, setRelatedProducts] = useState([]);
    const [reviews, setReviews] = useState([]);
    const [timeLeft, setTimeLeft] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                // Lấy chi tiết sản phẩm
                const res = await productApi.getById(id);
                setProduct(res.data);

                // Lấy tồn kho
                const stockRes = await inventoryApi.getStock(res.data.skuCode);
                setStock(stockRes.data);

                // Lấy sản phẩm liên quan (cùng category, trừ sản phẩm hiện tại)
                if (res.data.category) {
                    const allActive = await productApi.getActive();
                    const related = allActive.data
                        .filter(p => p.category === res.data.category && p.id !== res.data.id)
                        .slice(0, 4);
                    setRelatedProducts(related);
                }

                // Lấy đánh giá thật từ review-service
                try {
                    const reviewsRes = await reviewApi.getByProduct(res.data.id);
                    setReviews(reviewsRes.data);
                } catch (err) {
                    console.error('Không thể tải đánh giá:', err);
                    setReviews([]);
                }
            } catch (err) {
                console.error(err);
                showToast('Không tìm thấy sản phẩm', 'error');
                navigate('/');
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [id, navigate, showToast]);

    // Countdown timer
    useEffect(() => {
        if (!product?.flashSaleEndTime) return;

        const updateTimer = () => {
            const now = new Date();
            const end = new Date(product.flashSaleEndTime);
            const diff = end - now;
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
    }, [product]);

    const handleAddToCart = useCallback(() => {
        if (qty > stock) {
            showToast(`Chỉ còn ${stock} sản phẩm`, 'error');
            return;
        }
        addToCart(product, qty);
        showToast('Đã thêm vào giỏ hàng!', 'success');
    }, [product, qty, stock, addToCart, showToast]);

    const handleBuyNow = useCallback(() => {
        handleAddToCart();
        navigate('/cart');
    }, [handleAddToCart, navigate]);

    const increaseQty = () => {
        if (qty < stock) setQty(qty + 1);
        else showToast(`Chỉ còn ${stock} sản phẩm`, 'error');
    };

    const decreaseQty = () => {
        if (qty > 1) setQty(qty - 1);
    };

    if (loading) {
        return (
            <div className="min-h-screen flex justify-center items-center">
                <LoadingSpinner size={48} />
            </div>
        );
    }

    if (!product) return null;

    const discountPercent = Math.round((1 - product.flashSalePrice / product.originalPrice) * 100);
    const savedAmount = product.originalPrice - product.flashSalePrice;

    // Tính rating trung bình
    const avgRating = reviews.length
        ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
        : 0;

    return (
        <div className="bg-[#f5f5f5] min-h-screen pb-10">
            <div className="max-w-7xl mx-auto px-4 py-6">
                {/* Breadcrumb & Back button */}
                <div className="flex items-center justify-between mb-6">
                    <button
                        onClick={() => navigate(-1)}
                        className="flex items-center gap-1 text-gray-500 hover:text-[#ee4d2d] font-bold transition"
                    >
                        <ArrowLeft size={18} /> QUAY LẠI
                    </button>
                    <div className="text-sm text-gray-400">
                        Trang chủ / {product.category} / {product.name}
                    </div>
                </div>

                {/* Main product info */}
                <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                    <div className="grid md:grid-cols-12 gap-0">
                        {/* Image gallery (left) */}
                        <div className="md:col-span-5 p-6 border-r border-gray-100">
                            <div className="aspect-square relative overflow-hidden bg-gray-50 rounded-lg mb-4">
                                <img
                                    src={product.imageUrl}
                                    alt={product.name}
                                    className="w-full h-full object-contain"
                                />
                                {discountPercent > 0 && (
                                    <div className="absolute top-4 left-4 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                                        -{discountPercent}%
                                    </div>
                                )}
                            </div>
                            {/* Thumbnail placeholder (có thể mở rộng sau) */}
                            <div className="flex gap-2 overflow-x-auto">
                                <div className="w-16 h-16 border-2 border-[#ee4d2d] rounded-md overflow-hidden">
                                    <img src={product.imageUrl} className="w-full h-full object-cover" alt="" />
                                </div>
                            </div>
                        </div>

                        {/* Product details (right) */}
                        <div className="md:col-span-7 p-6 md:p-8">
                            <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-3">{product.name}</h1>

                            {/* Brand, rating, sold */}
                            <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-4">
                                {product.brand && (
                                    <span>
                                        Thương hiệu: <strong className="text-gray-800">{product.brand}</strong>
                                    </span>
                                )}
                                {reviews.length > 0 && (
                                    <span className="flex items-center gap-1">
                                        <Star size={14} fill="orange" className="text-orange-400" />
                                        <strong className="text-gray-800">{avgRating}</strong> ({reviews.length} đánh giá)
                                    </span>
                                )}
                                <span>
                                    Đã bán: <strong className="text-gray-800">{product.soldCount || 0}</strong>
                                </span>
                            </div>

                            {/* Price & Flash Sale timer */}
                            <div className="bg-[#f8f9fa] p-5 rounded-xl mb-6 border-l-4 border-[#ee4d2d]">
                                <div className="flex items-center gap-3 mb-2">
                                    <span className="text-gray-400 line-through text-lg">
                                        ₫{product.originalPrice?.toLocaleString()}
                                    </span>
                                    <span className="text-3xl font-black text-[#ee4d2d]">
                                        ₫{product.flashSalePrice?.toLocaleString()}
                                    </span>
                                    <span className="text-green-600 text-sm font-medium bg-green-100 px-2 py-1 rounded">
                                        Tiết kiệm ₫{savedAmount?.toLocaleString()}
                                    </span>
                                </div>

                                {timeLeft && (
                                    <div className="flex items-center gap-2 mt-2 text-sm">
                                        <Clock size={16} className="text-[#ee4d2d]" />
                                        <span className="font-medium">Kết thúc sau:</span>
                                        <div className="flex gap-1 font-mono font-bold">
                                            <span className="bg-[#ee4d2d] text-white px-1 rounded">{timeLeft.hours}</span>:
                                            <span className="bg-[#ee4d2d] text-white px-1 rounded">{String(timeLeft.minutes).padStart(2, '0')}</span>:
                                            <span className="bg-[#ee4d2d] text-white px-1 rounded">{String(timeLeft.seconds).padStart(2, '0')}</span>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Variants (placeholder) */}
                            <div className="mb-6">
                                <div className="text-sm text-gray-500 mb-2">Chọn loại hàng:</div>
                                <div className="flex gap-2">
                                    <button className="px-4 py-2 border rounded-md text-sm hover:border-[#ee4d2d] transition">
                                        Mặc định
                                    </button>
                                </div>
                            </div>

                            {/* Quantity selector */}
                            <div className="flex items-center gap-6 mb-8">
                                <span className="text-sm font-medium text-gray-600">Số lượng</span>
                                <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                                    <button
                                        onClick={decreaseQty}
                                        className="px-3 py-2 hover:bg-gray-100 transition border-r"
                                    >
                                        <Minus size={16} />
                                    </button>
                                    <span className="w-12 text-center font-bold text-lg">{qty}</span>
                                    <button
                                        onClick={increaseQty}
                                        className="px-3 py-2 hover:bg-gray-100 transition border-l"
                                    >
                                        <Plus size={16} />
                                    </button>
                                </div>
                                <span className="text-sm text-gray-500">({stock} sản phẩm có sẵn)</span>
                            </div>

                            {/* Action buttons */}
                            <div className="flex flex-col sm:flex-row gap-4">
                                <button
                                    onClick={handleAddToCart}
                                    className="flex-1 border-2 border-[#ee4d2d] text-[#ee4d2d] font-bold py-3 rounded-lg hover:bg-red-50 transition flex items-center justify-center gap-2"
                                >
                                    <ShoppingCart size={18} /> THÊM VÀO GIỎ
                                </button>
                                <button
                                    onClick={handleBuyNow}
                                    className="flex-1 bg-[#ee4d2d] text-white font-bold py-3 rounded-lg shadow-md hover:bg-[#d73211] transition flex items-center justify-center gap-2"
                                >
                                    <Zap size={18} /> MUA NGAY
                                </button>
                            </div>

                            {/* Delivery & warranty */}
                            <div className="mt-8 p-4 bg-gray-50 rounded-lg text-sm text-gray-600">
                                <div className="flex items-center gap-2 mb-2">
                                    <Truck size={16} /> Vận chuyển: Miễn phí toàn quốc
                                </div>
                                <div className="flex items-center gap-2">
                                    <ShieldCheck size={16} /> Bảo hành: 12 tháng chính hãng
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Specifications & Reviews tabs */}
                <div className="mt-8">
                    <div className="border-b border-gray-200 flex gap-6">
                        <button className="pb-2 font-bold text-[#ee4d2d] border-b-2 border-[#ee4d2d]">
                            Thông số kỹ thuật
                        </button>
                        <button className="pb-2 font-bold text-gray-500 hover:text-[#ee4d2d] transition">
                            Đánh giá ({reviews.length})
                        </button>
                    </div>

                    {/* Specifications table */}
                    <div className="mt-6 bg-white p-6 rounded-lg shadow-sm">
                        <h3 className="text-lg font-bold mb-4">Thông số chi tiết</h3>
                        {product.specifications && Object.keys(product.specifications).length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {Object.entries(product.specifications).map(([key, value]) => (
                                    <div key={key} className="flex border-b pb-2">
                                        <span className="w-1/3 text-gray-500 font-medium">{key}:</span>
                                        <span className="w-2/3 text-gray-800">{value}</span>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-gray-400">Chưa có thông số kỹ thuật</p>
                        )}
                    </div>

                    {/* Reviews section (now real data) */}
                    <div className="mt-6 bg-white p-6 rounded-lg shadow-sm">
                        <h3 className="text-lg font-bold mb-4">Đánh giá sản phẩm</h3>
                        {reviews.length === 0 ? (
                            <p className="text-gray-400 text-center py-8">Chưa có đánh giá nào cho sản phẩm này.</p>
                        ) : (
                            <div className="space-y-4">
                                {reviews.map((rev) => (
                                    <div key={rev.id} className="border-b pb-4">
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="font-bold">{rev.userName}</span>
                                            <div className="flex">
                                                {[...Array(5)].map((_, i) => (
                                                    <Star
                                                        key={i}
                                                        size={14}
                                                        fill={i < rev.rating ? 'orange' : 'none'}
                                                        className={i < rev.rating ? 'text-orange-400' : 'text-gray-300'}
                                                    />
                                                ))}
                                            </div>
                                            <span className="text-xs text-gray-400">
                                                {new Date(rev.createdAt).toLocaleDateString('vi-VN')}
                                            </span>
                                        </div>
                                        <p className="text-gray-700 text-sm">{rev.comment}</p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Related products */}
                {relatedProducts.length > 0 && (
                    <div className="mt-8">
                        <h3 className="text-xl font-bold mb-4">Có thể bạn cũng thích</h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {relatedProducts.map((item) => (
                                <div
                                    key={item.id}
                                    className="bg-white rounded-lg shadow-sm hover:shadow-md transition cursor-pointer p-3"
                                    onClick={() => navigate(`/product/${item.id}`)}
                                >
                                    <div className="aspect-square overflow-hidden rounded-md mb-2">
                                        <img
                                            src={item.imageUrl}
                                            alt={item.name}
                                            className="w-full h-full object-cover hover:scale-105 transition duration-300"
                                        />
                                    </div>
                                    <h4 className="text-sm font-medium line-clamp-2">{item.name}</h4>
                                    <div className="text-red-500 font-bold text-sm mt-1">
                                        ₫{item.flashSalePrice?.toLocaleString()}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProductDetailPage;