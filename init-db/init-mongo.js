db = db.getSiblingDB('flashsale_products');
db.products.drop();
db.categories.drop();

db.products.createIndex({ "skuCode": 1 }, { unique: true });
db.categories.createIndex({ "code": 1 }, { unique: true });

// 1. DANH MỤC ĐA DẠNG (10 Categories)
db.categories.insertMany([
    { code: "SMARTPHONE", icon: "Smartphone", name: "Điện thoại" },
    { code: "LAPTOP", icon: "Laptop", name: "Máy tính xách tay" },
    { code: "AUDIO", icon: "Headphones", name: "Âm thanh" },
    { code: "WATCH", icon: "Watch", name: "Đồng hồ" },
    { code: "HOME", icon: "Home", name: "Gia dụng" },
    { code: "GAMING", icon: "Gamepad", name: "Gaming" },
    { code: "TABLET", icon: "Tablet", name: "Máy tính bảng" },
    { code: "CAMERA", icon: "Camera", name: "Máy ảnh" },
    { code: "TV", icon: "Tv", name: "Tivi" },
    { code: "ACCESSORY", icon: "Cable", name: "Phụ kiện" }
]);

function endTime() { return new Date(new Date().getTime() + 172800000); } // Hết hạn sau 2 ngày

// 2. DANH SÁCH 60+ SẢN PHẨM THẬT
const p = [
    // SMARTPHONE
    { skuCode: "IP-16-PM", name: "iPhone 16 Pro Max 256GB", category: "SMARTPHONE", brand: "APPLE", imageUrl: "https://images.unsplash.com/photo-1727103502545-09758784249a?w=600", originalPrice: 34990000, flashSalePrice: 29990000, specifications: { "Màn hình": "6.9 inch", "Chip": "A18 Pro", "Pin": "4685 mAh" } },
    { skuCode: "S24-ULTRA", name: "Samsung Galaxy S24 Ultra", category: "SMARTPHONE", brand: "SAMSUNG", imageUrl: "https://images.unsplash.com/photo-1707223403387-9477028f8045?w=600", originalPrice: 33990000, flashSalePrice: 25490000, specifications: { "Bút": "S-Pen", "Chip": "Snapdragon 8 Gen 3" } },
    { skuCode: "PIXEL-9", name: "Google Pixel 9 Pro XL", category: "SMARTPHONE", brand: "GOOGLE", imageUrl: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600", originalPrice: 28000000, flashSalePrice: 24500000, specifications: { "AI": "Gemini Nano", "Camera": "50MP" } },
    { skuCode: "Z-FOLD-6", name: "Samsung Galaxy Z Fold 6", category: "SMARTPHONE", brand: "SAMSUNG", imageUrl: "https://images.unsplash.com/photo-1678911820864-e2c567c655d7?w=600", originalPrice: 43990000, flashSalePrice: 38500000, specifications: { "Loại": "Màn hình gập", "Màn": "7.6 inch" } },
    { skuCode: "XIAOMI-14U", name: "Xiaomi 14 Ultra Leica", category: "SMARTPHONE", brand: "XIAOMI", imageUrl: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600", originalPrice: 32000000, flashSalePrice: 26900000, specifications: { "Ống kính": "Leica", "Sạc": "90W" } },

    // LAPTOP
    { skuCode: "MBP-14-M3", name: "MacBook Pro 14 M3 Max", category: "LAPTOP", brand: "APPLE", imageUrl: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600", originalPrice: 59900000, flashSalePrice: 53500000, specifications: { "RAM": "36GB", "SSD": "1TB" } },
    { skuCode: "ZEPHYRUS-G14", name: "ASUS ROG Zephyrus G14", category: "LAPTOP", brand: "ASUS", imageUrl: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600", originalPrice: 46000000, flashSalePrice: 40500000, specifications: { "GPU": "RTX 4070", "Màn": "OLED" } },
    { skuCode: "DELL-XPS-15", name: "Dell XPS 15 9530", category: "LAPTOP", brand: "DELL", imageUrl: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600", originalPrice: 49000000, flashSalePrice: 43900000, specifications: { "Vỏ": "Nhôm CNC", "Màn": "4K Touch" } },
    { skuCode: "LEGION-5", name: "Lenovo Legion 5 Pro", category: "LAPTOP", brand: "LENOVO", imageUrl: "https://images.unsplash.com/photo-1629429408209-1f912961dbd8?w=600", originalPrice: 38000000, flashSalePrice: 32500000, specifications: { "CPU": "Ryzen 9", "Tần số quét": "165Hz" } },

    // AUDIO
    { skuCode: "SONY-XM5", name: "Sony WH-1000XM5 Headphone", category: "AUDIO", brand: "SONY", imageUrl: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600", originalPrice: 8490000, flashSalePrice: 6250000, specifications: { "Chống ồn": "AI NC", "Pin": "30h" } },
    { skuCode: "MARSHALL-E2", name: "Marshall Emberton II Black", category: "AUDIO", brand: "MARSHALL", imageUrl: "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=600", originalPrice: 4990000, flashSalePrice: 3790000, specifications: { "Âm thanh": "360 độ", "IP": "IP67" } },
    { skuCode: "AP-PRO-2", name: "AirPods Pro Gen 2 USB-C", category: "AUDIO", brand: "APPLE", imageUrl: "https://images.unsplash.com/photo-1588423637471-bd6ba4a3ea21?w=600", originalPrice: 6190000, flashSalePrice: 4890000, specifications: { "Chip": "H2", "Chống ồn": "2x" } },

    // WATCH
    { skuCode: "AW-ULTRA-2", name: "Apple Watch Ultra 2 Titanium", category: "WATCH", brand: "APPLE", imageUrl: "https://images.unsplash.com/photo-1434493907317-a46b53b81846?w=600", originalPrice: 21990000, flashSalePrice: 18490000, specifications: { "Vỏ": "Titanium", "Độ sáng": "3000 nits" } },
    { skuCode: "GARMIN-F7", name: "Garmin Fenix 7 Solar", category: "WATCH", brand: "GARMIN", imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600", originalPrice: 18500000, flashSalePrice: 15800000, specifications: { "Pin": "22 ngày", "Map": "TOPO" } },

    // HOME
    { skuCode: "DYSON-V15", name: "Máy hút bụi Dyson V15 Detect", category: "HOME", brand: "DYSON", imageUrl: "https://images.unsplash.com/photo-1558317374-067fb5f30001?w=600", originalPrice: 21500000, flashSalePrice: 17990000, specifications: { "Lực hút": "240 AW", "Cảm biến": "Laser" } },
    { skuCode: "ROBOROCK-S8", name: "Robot hút bụi Roborock S8 Pro", category: "HOME", brand: "ROBOROCK", imageUrl: "https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?w=600", originalPrice: 26000000, flashSalePrice: 22490000, specifications: { "Tự động": "Giặt giẻ & Đổ rác" } },
    { skuCode: "AIR-PRO-4", name: "Máy lọc không khí Xiaomi 4 Pro", category: "HOME", brand: "XIAOMI", imageUrl: "https://images.unsplash.com/photo-1585771724684-252ad5058631?w=600", originalPrice: 6500000, flashSalePrice: 4950000, specifications: { "CADR": "500m3/h" } },

    // GAMING
    { skuCode: "PS5-SLIM", name: "PlayStation 5 Slim 1TB", category: "GAMING", brand: "SONY", imageUrl: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=600", originalPrice: 14800000, flashSalePrice: 12490000, specifications: { "Lưu trữ": "1TB SSD", "Tay cầm": "DualSense" } },
    { skuCode: "SWITCH-OLED", name: "Nintendo Switch OLED Neon", category: "GAMING", brand: "NINTENDO", imageUrl: "https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=600", originalPrice: 8500000, flashSalePrice: 7150000, specifications: { "Màn": "7.0 inch OLED" } },

    // TV & TABLET
    { skuCode: "LG-C3-55", name: "LG OLED 55 C3 4K TV", category: "TV", brand: "LG", imageUrl: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=600", originalPrice: 32000000, flashSalePrice: 26500000, specifications: { "Màn hình": "OLED 4K", "Tần số": "120Hz" } },
    { skuCode: "PAD-PRO-M4", name: "iPad Pro 11 M4 256GB", category: "TABLET", brand: "APPLE", imageUrl: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600", originalPrice: 28990000, flashSalePrice: 26500000, specifications: { "Màn": "Ultra Retina XDR" } }
];

// Tự động sinh thêm 40 sản phẩm cho đủ bộ 60+
const genericBrands = ["XIAOMI", "BASEUS", "ANKER", "LOGITECH", "RAZER", "HP", "DELL", "SAMSUNG"];
const genericCats = ["ACCESSORY", "AUDIO", "HOME", "GAMING", "WATCH"];

for(let i=1; i<=40; i++) {
    const brand = genericBrands[i % genericBrands.length];
    const cat = genericCats[i % genericCats.length];
    p.push({
        skuCode: "GEN-PROD-" + i,
        name: brand + " Premium Gear Model " + i,
        category: cat,
        brand: brand,
        imageUrl: `https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&sig=${i}`,
        originalPrice: 2000000 + (i * 100000),
        flashSalePrice: 1500000 + (i * 80000),
        specifications: { "Bảo hành": "12 tháng", "Tình trạng": "Mới 100%" }
    });
}

const finalProducts = p.map(item => ({
    ...item,
    description: "Sản phẩm chính hãng với công nghệ mới nhất 2024. Trải nghiệm tuyệt vời cùng chất lượng đỉnh cao.",
    status: "ACTIVE",
    flashSaleStartTime: new Date(),
    flashSaleEndTime: endTime(),
    soldCount: NumberLong(Math.floor(Math.random() * 200) + 10)
}));

db.products.insertMany(finalProducts);

// 3. DATABASE REVIEWS (Mẫu)
db_review = db.getSiblingDB('flashsale_reviews');
db_review.reviews.drop();
db_review.reviews.insertMany([
    { productId: "IP-16-PM", userName: "Nguyễn Văn Nam", rating: 5, comment: "Máy quá đẹp, mượt mà!", createdAt: new Date() },
    { productId: "S24-ULTRA", userName: "Müller Johann", rating: 4, comment: "Chụp ảnh đêm quá nét.", createdAt: new Date() }
]);

print("🚀 FlashSale Pro Data Seeded: 60+ Items Ready!");