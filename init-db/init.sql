\c inventory_db;

-- Xóa dữ liệu cũ để tránh lỗi Duplicate
TRUNCATE TABLE inventory;

-- 1. Nạp kho cho các sản phẩm chính
INSERT INTO inventory (sku_code, stock, version) VALUES 
('IP-16-PM', 50, 0), ('S24-ULTRA', 40, 0), ('PIXEL-9', 30, 0), ('Z-FOLD-6', 20, 0), ('XIAOMI-14U', 25, 0),
('MBP-14-M3', 15, 0), ('ZEPHYRUS-G14', 10, 0), ('DELL-XPS-15', 12, 0), ('LEGION-5', 20, 0),
('SONY-XM5', 100, 0), ('MARSHALL-E2', 80, 0), ('AP-PRO-2', 200, 0),
('AW-ULTRA-2', 15, 0), ('GARMIN-F7', 10, 0),
('DYSON-V15', 5, 0), ('ROBOROCK-S8', 8, 0), ('AIR-PRO-4', 50, 0),
('PS5-SLIM', 30, 0), ('SWITCH-OLED', 45, 0),
('LG-C3-55', 7, 0), ('PAD-PRO-M4', 22, 0);

-- 2. Nạp kho cho 40 sản phẩm sinh tự động (Mã GEN-PROD-...)
INSERT INTO inventory (sku_code, stock, version)
SELECT 'GEN-PROD-' || i, 100, 0
FROM generate_series(1, 40) AS i;