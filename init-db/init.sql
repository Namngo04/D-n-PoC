-- ==========================================================
-- 1. KHỞI TẠO CÁC CƠ SỞ DỮ LIỆU RIÊNG BIỆT
-- ==========================================================
SELECT 'Khởi tạo các database con...' AS msg;

-- Lưu ý: Lệnh CREATE DATABASE không được nằm trong khối TRANSACTION
-- Docker sẽ chạy file này với quyền admin (postgres)
CREATE DATABASE inventory_db;
CREATE DATABASE order_db;

-- ==========================================================
-- 2. THIẾT KẾ CẤU TRÚC CHO INVENTORY_DB
-- ==========================================================
\c inventory_db;

CREATE TABLE IF NOT EXISTS inventory (
    id SERIAL PRIMARY KEY,
    sku_code VARCHAR(100) UNIQUE NOT NULL, -- Mã liên kết với Product
    stock INTEGER NOT NULL DEFAULT 0,      -- Tồn kho thực tế
    version BIGINT DEFAULT 0               -- Chống tranh chấp (Optimistic Locking)
);

-- Chèn dữ liệu mẫu cho kho hàng
INSERT INTO inventory (sku_code, stock, version)
VALUES ('IPHONE-15-TITAN-001', 100, 0)
ON CONFLICT (sku_code) DO NOTHING;

INSERT INTO inventory (sku_code, stock, version)
VALUES ('MACBOOK-M3-001', 50, 0)
ON CONFLICT (sku_code) DO NOTHING;

-- ==========================================================
-- 3. THIẾT KẾ CẤU TRÚC CHO ORDER_DB
-- ==========================================================
\c order_db;

CREATE TABLE IF NOT EXISTS orders (
    id SERIAL PRIMARY KEY,
    order_number VARCHAR(255) UNIQUE NOT NULL, -- Mã đơn hàng (UUID)
    sku_code VARCHAR(100) NOT NULL,            -- Mã sản phẩm
    price DECIMAL(19, 2) NOT NULL,             -- Giá lúc mua
    quantity INTEGER NOT NULL,                 -- Số lượng
    user_id VARCHAR(255) NOT NULL,             -- Mã khách hàng
    status VARCHAR(50) NOT NULL,               -- PENDING, SUCCESS, FAILED
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL
);

SELECT 'Hoàn tất khởi tạo Database tổng thể!' AS msg;