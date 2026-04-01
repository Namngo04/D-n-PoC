// src/api/index.js
import axios from 'axios';

const API_GATEWAY = 'http://localhost:8080';

const apiClient = axios.create({
    baseURL: API_GATEWAY,
    timeout: 15000,
    withCredentials: true,
    headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-cache',
        'Pragma': 'no-cache',
        'Expires': '0',
    },
});

// ---------- 1. Xác thực ----------
export const authApi = {
    me: () => apiClient.get('/auth/me'),
};

// ---------- 2. Sản phẩm ----------
export const productApi = {
    // Lấy sản phẩm ACTIVE
    getActive: () => apiClient.get('/product-service/api/v1/products/active'),

    // Lấy tất cả sản phẩm
    getAll: () => apiClient.get('/product-service/api/v1/products'),

    // Lấy chi tiết sản phẩm theo id
    getById: (id) => apiClient.get(`/product-service/api/v1/products/${id}`),

    // Lấy danh mục
    getCategories: () => apiClient.get('/product-service/api/v1/products/categories'),

    // Tạo sản phẩm mới
    create: (data) => apiClient.post('/product-service/api/v1/products', data),
};

// ---------- 3. Kho hàng ----------
export const inventoryApi = {
    getStock: (sku) => apiClient.get(`/inventory-service/api/v1/inventory/stock/${sku}`),
    addStock: (data) => apiClient.post('/inventory-service/api/v1/inventory', data),
};

// ---------- 4. Đơn hàng ----------
export const orderApi = {
    placeOrder: (data) => apiClient.post('/order-service/api/v1/orders', data),

    getUserOrders: (email) => apiClient.get(`/order-service/api/v1/orders/user/${email}`),

    // ĐÃ SỬA LỖI 404: Thêm /detail vào đường dẫn để khớp với Backend
    getOrderByNumber: (orderNumber) => apiClient.get(`/order-service/api/v1/orders/detail/${orderNumber}`),

    resetRedis: (sku, quantity) =>
        apiClient.post(`/order-service/api/v1/orders/reset-redis?sku=${sku}&quantity=${quantity}`),

    // Lấy số lượng đã bán
    getSoldCount: (sku) => apiClient.get(`/order-service/api/v1/orders/sold/${sku}`),
};

// ---------- 5. Đánh giá ----------
export const reviewApi = {
    getByProduct: (productId) => apiClient.get(`/review-service/api/v1/reviews/product/${productId}`),
    create: (data) => apiClient.post('/review-service/api/v1/reviews', data),
};

// ---------- 6. Giỏ hàng (local) ----------
export const cartApi = {
    getCart: () => JSON.parse(localStorage.getItem('flashsale_cart') || '[]'),
    saveCart: (cart) => localStorage.setItem('flashsale_cart', JSON.stringify(cart)),
};

export default apiClient;