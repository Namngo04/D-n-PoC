// 1. Chuyển sang Database chuyên biệt cho Product
db = db.getSiblingDB('flashsale_products');

// 2. Xóa dữ liệu cũ nếu có để làm mới hoàn toàn
db.products.drop();



// 4. Bơm "Đại tiệc công nghệ"
db.products.insertMany([
    {
        "_class": "com.swirfcase.productservice.model.Product",
        "skuCode": "IPHONE-15-PRO-256",
        "name": "Apple iPhone 15 Pro 256GB Titan Xanh",
        "description": "Chip A17 Pro cực mạnh, khung viền Titan siêu bền nhẹ.",
        "imageUrl": "https://img.example.com/iphone-15.jpg",
        "originalPrice": 28990000,
        "flashSalePrice": 24990000,
        "status": "ACTIVE",
        "flashSaleStartTime": new Date(new Date().getTime() - 3600000), // Bán từ 1 tiếng trước
        "flashSaleEndTime": new Date(new Date().getTime() + 7200000)    // Kết thúc sau 2 tiếng nữa
    },
    {
        "_class": "com.swirfcase.productservice.model.Product",
        "skuCode": "MACBOOK-AIR-M3-13",
        "name": "MacBook Air 13 inch M3 8CPU 10GPU 8GB/256GB",
        "description": "Siêu mỏng nhẹ, pin 18 tiếng, chip M3 thế hệ mới.",
        "imageUrl": "https://img.example.com/mac-m3.jpg",
        "originalPrice": 27990000,
        "flashSalePrice": 22990000,
        "status": "ACTIVE",
        "flashSaleStartTime": new Date(new Date().getTime() - 1800000), // Bán từ 30p trước
        "flashSaleEndTime": new Date(new Date().getTime() + 10800000)   // Kết thúc sau 3 tiếng nữa
    },
    {
        "_class": "com.swirfcase.productservice.model.Product",
        "skuCode": "SAMSUNG-S24-ULTRA",
        "name": "Samsung Galaxy S24 Ultra 5G 256GB",
        "description": "Quyền năng AI, Camera 200MP, bút S-Pen tích hợp.",
        "imageUrl": "https://img.example.com/s24-ultra.jpg",
        "originalPrice": 33990000,
        "flashSalePrice": 28490000,
        "status": "ACTIVE",
        "flashSaleStartTime": new Date(),
        "flashSaleEndTime": new Date(new Date().getTime() + 14400000)
    },
    {
        "_class": "com.swirfcase.productservice.model.Product",
        "skuCode": "SONY-WH-1000XM5",
        "name": "Tai nghe Sony WH-1000XM5 Chống ồn",
        "description": "Công nghệ chống ồn hàng đầu, âm thanh Hi-Res tuyệt hảo.",
        "imageUrl": "https://img.example.com/sony-xm5.jpg",
        "originalPrice": 8490000,
        "flashSalePrice": 5990000,
        "status": "ACTIVE",
        "flashSaleStartTime": new Date(new Date().getTime() - 7200000),
        "flashSaleEndTime": new Date(new Date().getTime() + 3600000)
    },
    {
        "_class": "com.swirfcase.productservice.model.Product",
        "skuCode": "IPAD-PRO-M4-11",
        "name": "iPad Pro 11 inch M4 Wi-Fi 256GB (2024)",
        "description": "Màn hình Ultra Retina XDR OLED, siêu mỏng 5.3mm.",
        "imageUrl": "https://img.example.com/ipad-m4.jpg",
        "originalPrice": 28990000,
        "flashSalePrice": 26490000,
        "status": "ACTIVE",
        "flashSaleStartTime": new Date(),
        "flashSaleEndTime": new Date(new Date().getTime() + 18000000)
    },
    // HÀNG SẮP BÁN (DRAFT) - Bot sẽ không nạp lên RAM
    {
        "_class": "com.swirfcase.productservice.model.Product",
        "skuCode": "APPLE-WATCH-S9",
        "name": "Apple Watch Series 9 GPS 41mm viền nhôm",
        "description": "Tính năng Double Tap mới, màn hình siêu sáng 2000 nits.",
        "imageUrl": "https://img.example.com/watch-s9.jpg",
        "originalPrice": 10490000,
        "flashSalePrice": 8990000,
        "status": "DRAFT", // Trạng thái nháp
        "flashSaleStartTime": new Date(new Date().getTime() + 86400000), // Bán vào ngày mai
        "flashSaleEndTime": new Date(new Date().getTime() + 93600000)
    },
    {
        "_class": "com.swirfcase.productservice.model.Product",
        "skuCode": "PS5-SLIM-DISC",
        "name": "PlayStation 5 Slim (Standard Edition)",
        "description": "Thiết kế nhỏ gọn hơn, ổ cứng 1TB tốc độ cao.",
        "imageUrl": "https://img.example.com/ps5-slim.jpg",
        "originalPrice": 14990000,
        "flashSalePrice": 12990000,
        "status": "DRAFT",
        "flashSaleStartTime": new Date(new Date().getTime() + 43200000), // Bán sau 12 tiếng nữa
        "flashSaleEndTime": new Date(new Date().getTime() + 50400000)
    },
    {
        "_class": "com.swirfcase.productservice.model.Product",
        "skuCode": "DJI-POCKET-3",
        "name": "Camera DJI Osmo Pocket 3 Standard",
        "description": "Cảm biến CMOS 1 inch, quay phim 4K/120fps.",
        "imageUrl": "https://img.example.com/dji-p3.jpg",
        "originalPrice": 12990000,
        "flashSalePrice": 11490000,
        "status": "DRAFT"
    },
    {
        "_class": "com.swirfcase.productservice.model.Product",
        "skuCode": "ROG-ALLY-X",
        "name": "Máy chơi game ASUS ROG Ally X (2024)",
        "description": "Mạnh mẽ với chip Ryzen Z1 Extreme, pin 80Wh.",
        "imageUrl": "https://img.example.com/rog-ally.jpg",
        "originalPrice": 22990000,
        "flashSalePrice": 19990000,
        "status": "DRAFT"
    },
    // HÀNG ĐÃ HẾT HẠN (ENDED) - Bot sẽ xóa khỏi RAM
    {
        "_class": "com.swirfcase.productservice.model.Product",
        "skuCode": "AIRPODS-PRO-2-USB-C",
        "name": "Apple AirPods Pro (Gen 2) MagSafe USB-C",
        "description": "Chống ồn gấp 2 lần, cổng sạc USB-C mới.",
        "imageUrl": "https://img.example.com/airpods.jpg",
        "originalPrice": 6190000,
        "flashSalePrice": 4990000,
        "status": "ENDED", // Đã kết thúc
        "flashSaleStartTime": new Date(new Date().getTime() - 86400000), // Bán từ hôm qua
        "flashSaleEndTime": new Date(new Date().getTime() - 79200000)    // Hết từ lâu rồi
    },
    {
        "_class": "com.swirfcase.productservice.model.Product",
        "skuCode": "DYSON-AIRWRAP-LONG",
        "name": "Máy tạo kiểu tóc Dyson Airwrap Multi-styler",
        "description": "Công nghệ Coanda, tạo kiểu không dùng nhiệt cực cao.",
        "imageUrl": "https://img.example.com/dyson.jpg",
        "originalPrice": 15900000,
        "flashSalePrice": 13900000,
        "status": "ENDED"
    },
    {
        "_class": "com.swirfcase.productservice.model.Product",
        "skuCode": "LOGITECH-MX-MASTER-3S",
        "name": "Chuột không dây Logitech MX Master 3S",
        "description": "Click cực êm, cảm biến 8000 DPI mọi bề mặt.",
        "imageUrl": "https://img.example.com/mx3s.jpg",
        "originalPrice": 2490000,
        "flashSalePrice": 1890000,
        "status": "ENDED"
    }
]);

print(">>> [DOCKER INIT] Hoàn tất nạp 12 sản phẩm chuyên nghiệp vào MongoDB!");