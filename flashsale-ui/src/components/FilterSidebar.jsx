import React from 'react';
import { Smartphone, Laptop, Headphones, X } from 'lucide-react';

const categories = [
    { key: 'ALL', label: 'Tất cả', icon: null },
    { key: 'SMARTPHONE', label: 'Điện thoại', icon: Smartphone },
    { key: 'LAPTOP', label: 'Laptop', icon: Laptop },
    { key: 'AUDIO', label: 'Âm thanh', icon: Headphones },
];

const ratings = [
    { value: 0, label: 'Tất cả' },
    { value: 4, label: '4 sao trở lên' },
    { value: 4.5, label: '4.5 sao trở lên' },
];

const FilterSidebar = ({
                           selectedCate,
                           onCateChange,
                           priceRange,
                           onPriceChange,
                           ratingFilter,
                           onRatingChange,
                           inStockOnly,
                           onInStockChange,
                           onClearFilters,
                       }) => {
    return (
        <div className="bg-white rounded-lg shadow-sm p-4 space-y-6">
            <div className="flex justify-between items-center">
                <h3 className="font-bold text-gray-800">Bộ lọc</h3>
                <button onClick={onClearFilters} className="text-xs text-orange-500 flex items-center gap-1">
                    <X size={12} /> Xóa tất cả
                </button>
            </div>

            {/* Danh mục */}
            <div>
                <h4 className="text-sm font-medium mb-2">Danh mục</h4>
                <div className="space-y-1">
                    {categories.map((c) => (
                        <button
                            key={c.key}
                            onClick={() => onCateChange(c.key)}
                            className={`w-full text-left px-2 py-1.5 text-sm rounded-md flex items-center gap-2 transition ${
                                selectedCate === c.key
                                    ? 'bg-orange-50 text-orange-600 font-medium'
                                    : 'hover:bg-gray-50 text-gray-700'
                            }`}
                        >
                            {c.icon && <c.icon size={16} />}
                            {c.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Khoảng giá */}
            <div>
                <h4 className="text-sm font-medium mb-2">Khoảng giá</h4>
                <div className="flex gap-2">
                    <input
                        type="number"
                        placeholder="Từ"
                        value={priceRange.min}
                        onChange={(e) => onPriceChange({ ...priceRange, min: Number(e.target.value) || 0 })}
                        className="w-1/2 p-2 border rounded-md text-sm"
                    />
                    <input
                        type="number"
                        placeholder="Đến"
                        value={priceRange.max}
                        onChange={(e) => onPriceChange({ ...priceRange, max: Number(e.target.value) || 10000000 })}
                        className="w-1/2 p-2 border rounded-md text-sm"
                    />
                </div>
            </div>

            {/* Đánh giá */}
            <div>
                <h4 className="text-sm font-medium mb-2">Đánh giá</h4>
                <div className="space-y-1">
                    {ratings.map((r) => (
                        <label key={r.value} className="flex items-center gap-2 text-sm">
                            <input
                                type="radio"
                                name="rating"
                                checked={ratingFilter === r.value}
                                onChange={() => onRatingChange(r.value)}
                                className="accent-orange-500"
                            />
                            {r.label}
                        </label>
                    ))}
                </div>
            </div>

            {/* Còn hàng */}
            <div>
                <label className="flex items-center gap-2 text-sm">
                    <input
                        type="checkbox"
                        checked={inStockOnly}
                        onChange={(e) => onInStockChange(e.target.checked)}
                        className="accent-orange-500"
                    />
                    Chỉ hiển thị sản phẩm còn hàng
                </label>
            </div>
        </div>
    );
};

export default FilterSidebar;