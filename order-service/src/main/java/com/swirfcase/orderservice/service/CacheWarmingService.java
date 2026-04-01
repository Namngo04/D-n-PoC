package com.swirfcase.orderservice.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Slf4j
public class CacheWarmingService {

    private final StringRedisTemplate redisTemplate;
    private static final String REDIS_KEY_PREFIX = "inventory:";

    // ĐÃ XÓA HÀM QUÉT 5 PHÚT (@Scheduled) ĐỂ TIẾT KIỆM TÀI NGUYÊN SERVER

    // Giữ lại hàm này để Admin có thể nạp kho thủ công qua API nếu cần
    public void setStock(String sku, int quantity) {
        redisTemplate.opsForValue().set(REDIS_KEY_PREFIX + sku, String.valueOf(quantity));
        log.info(">>> [MANUAL] Đã nạp thủ công {} sản phẩm cho SKU: {}", quantity, sku);
    }
}