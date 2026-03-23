package com.swirfcase.orderservice.service;

import com.swirfcase.orderservice.client.InventoryClient;
import com.swirfcase.orderservice.client.ProductClient;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
@Slf4j
public class CacheWarmingService {

    private final ProductClient productClient;
    private final InventoryClient inventoryClient;
    private final StringRedisTemplate redisTemplate;

    // Tiền tố Key trên Redis (ví dụ: inventory:IPHONE-15)
    private static final String REDIS_KEY_PREFIX = "inventory:";

    /**
     * Tự động quét sản phẩm Flash Sale định kỳ.
     * fixedRate = 60000 (1 phút chạy 1 lần) là mức hợp lý để không gây tải cho hệ thống.
     */
    @Scheduled(fixedRate = 60000)
    public void autoWarmCache() {
        log.info(">>> [BOT] Bắt đầu quét sản phẩm ACTIVE từ MongoDB để nạp lên RAM (Redis)...");

        try {
            // 1. Gọi Product-Service lấy danh sách sản phẩm đang ACTIVE
            List<Map<String, Object>> activeProducts = productClient.getActiveProducts();

            if (activeProducts != null && !activeProducts.isEmpty()) {
                log.info(">>> [BOT] Tìm thấy {} sản phẩm đang ở trạng thái ACTIVE.", activeProducts.size());

                for (Map<String, Object> product : activeProducts) {
                    String sku = (String) product.get("skuCode");

                    // 2. Với mỗi mã SKU, gọi Inventory-Service để lấy số tồn kho thật từ Postgres
                    Integer realStock = inventoryClient.getStockQuantity(sku);

                    if (realStock == null) realStock = 0;

                    // 3. Đổ dữ liệu vào RAM (Redis)
                    // Chúng ta dùng lệnh SET để ghi đè số lượng mới nhất vào RAM
                    redisTemplate.opsForValue().set(REDIS_KEY_PREFIX + sku, String.valueOf(realStock));

                    log.info(">>> [SUCCESS] Đồng bộ thành công SKU: {} | Tồn kho thực tế: {} | Trạng thái: SẴN SÀNG BÁN", sku, realStock);
                }
            } else {
                log.warn(">>> [BOT] Hiện không có sản phẩm nào ở trạng thái ACTIVE trong MongoDB.");
            }
        } catch (Exception e) {
            // Log lỗi chi tiết nhưng không làm sập ứng dụng
            log.error(">>> [WAITING] Con Bot chưa thể kết nối tới các Service khác hoặc Gateway. Sẽ thử lại sau 1 phút. Chi tiết: {}", e.getMessage());
        }
    }
}