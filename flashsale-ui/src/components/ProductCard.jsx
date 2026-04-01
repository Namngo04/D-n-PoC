import React from 'react';
import { ShoppingCart, Heart, Star } from 'lucide-react';

const ProductCard = ({ product, onAddToCart, onClick }) => {
    const discount = Math.round((1 - product.flashSalePrice / product.originalPrice) * 100);
    const soldPercentage = (product.soldCount / (product.soldCount + product.stock)) * 100;

    return (
        <div
            className="bg-white rounded-lg shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer group overflow-hidden border border-gray-100"
            onClick={onClick}
        >
            <div className="relative aspect-square overflow-hidden bg-gray-100">
                <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {discount > 0 && (
                    <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                        -{discount}%
                    </div>
                )}
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        // wishlist logic here
                    }}
                    className="absolute top-2 right-2 bg-white/80 backdrop-blur-sm p-1.5 rounded-full hover:bg-white transition"
                >
                    <Heart size={16} className="text-gray-600 hover:text-red-500" />
                </button>
            </div>

            <div className="p-3">
                <h3 className="font-medium text-gray-800 line-clamp-2 min-h-[48px] text-sm">
                    {product.name}
                </h3>

                <div className="flex items-center gap-1 mt-1">
                    <div className="flex">
                        {[1, 2, 3, 4, 5].map((i) => (
                            <Star
                                key={i}
                                size={12}
                                fill={i <= Math.floor(product.rating) ? 'orange' : 'none'}
                                className={i <= Math.floor(product.rating) ? 'text-orange-400' : 'text-gray-300'}
                            />
                        ))}
                    </div>
                    <span className="text-xs text-gray-500 ml-1">({product.reviewCount})</span>
                </div>

                <div className="mt-2 flex items-baseline gap-2">
          <span className="text-red-600 font-bold text-base">
            ₫{product.flashSalePrice.toLocaleString()}
          </span>
                    <span className="text-gray-400 text-xs line-through">
            ₫{product.originalPrice.toLocaleString()}
          </span>
                </div>

                {product.stock < 10 && product.stock > 0 && (
                    <p className="text-xs text-orange-500 mt-1">Chỉ còn {product.stock} sản phẩm</p>
                )}

                {/* Progress bar for flash sale */}
                {product.stock > 0 && (
                    <div className="mt-2">
                        <div className="h-1 bg-gray-200 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-red-500 rounded-full"
                                style={{ width: `${Math.min(100, soldPercentage)}%` }}
                            />
                        </div>
                        <p className="text-[10px] text-gray-400 mt-1">Đã bán {product.soldCount}</p>
                    </div>
                )}

                <button
                    onClick={(e) => onAddToCart(product, e)}
                    disabled={product.stock === 0}
                    className={`mt-3 w-full py-2 rounded-lg text-sm font-medium flex items-center justify-center gap-1 transition ${
                        product.stock === 0
                            ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                            : 'bg-orange-500 text-white hover:bg-orange-600'
                    }`}
                >
                    <ShoppingCart size={14} />
                    {product.stock === 0 ? 'Hết hàng' : 'Thêm vào giỏ'}
                </button>
            </div>
        </div>
    );
};

export default ProductCard;