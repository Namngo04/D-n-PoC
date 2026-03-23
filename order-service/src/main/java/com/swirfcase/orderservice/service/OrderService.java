package com.swirfcase.orderservice.service;

import com.swirfcase.orderservice.dto.OrderRequest;
import com.swirfcase.orderservice.model.Order;
import com.swirfcase.orderservice.repository.OrderRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.data.redis.core.script.DefaultRedisScript;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Collections;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
public class OrderService {

    private final OrderRepository orderRepository;
    private final StringRedisTemplate redisTemplate;
    private final KafkaTemplate<String, Object> kafkaTemplate; // Thêm thằng này

    private static final String LUA_SCRIPT =
            "local stock = redis.call('get', KEYS[1]) " +
                    "if (stock == nil or tonumber(stock) < tonumber(ARGV[1])) then " +
                    "    return -1 " +
                    "else " +
                    "    return redis.call('decrby', KEYS[1], ARGV[1]) " +
                    "end";

    public String placeOrder(OrderRequest orderRequest) {
        String redisKey = "inventory:" + orderRequest.getSkuCode();

        // 1. Trừ kho trên Redis (Tốc độ ánh sáng)
        DefaultRedisScript<Long> redisScript = new DefaultRedisScript<>(LUA_SCRIPT, Long.class);
        Long result = redisTemplate.execute(redisScript, Collections.singletonList(redisKey), orderRequest.getQuantity().toString());

        if (result == -1) return "Hết hàng!";

        // 2. Lưu đơn hàng vào Database tạm thời với trạng thái PENDING
        Order order = Order.builder()
                .orderNumber(UUID.randomUUID().toString())
                .skuCode(orderRequest.getSkuCode())
                .price(orderRequest.getPrice())
                .quantity(orderRequest.getQuantity())
                .userId(orderRequest.getUserId())
                .status("SUCCESS")
                .createdAt(LocalDateTime.now())
                .build();
        orderRepository.save(order);

        // 3. BẮN TIN NHẮN SANG KAFKA ĐỂ INVENTORY SERVICE TRỪ KHO THẬT
        // Gửi đi: SKU và Số lượng mua
        kafkaTemplate.send("order-placed-topic", orderRequest);

        log.info(">>> [KAFKA] Đã gửi thông tin đơn hàng {} sang hệ thống xử lý kho.", order.getOrderNumber());

        return "Đặt hàng thành công! Mã đơn: " + order.getOrderNumber();
    }
}