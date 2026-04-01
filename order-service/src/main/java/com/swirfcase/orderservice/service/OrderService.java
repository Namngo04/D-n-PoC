package com.swirfcase.orderservice.service;

import com.swirfcase.orderservice.client.InventoryClient;
import com.swirfcase.orderservice.dto.OrderEventDto;
import com.swirfcase.orderservice.dto.OrderRequest;
import com.swirfcase.orderservice.model.Order;
import com.swirfcase.orderservice.model.OrderItem;
import com.swirfcase.orderservice.repository.OrderRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.data.redis.core.script.DefaultRedisScript;
import org.springframework.http.HttpStatus;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.Collections;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
public class OrderService {

    private final OrderRepository orderRepository;
    private final StringRedisTemplate redisTemplate;
    private final KafkaTemplate<String, Object> kafkaTemplate;
    private final InventoryClient inventoryClient;

    private static final String LUA_DEDUCT_SCRIPT =
            "local stock = redis.call('get', KEYS[1]) " +
                    "if (stock == nil or tonumber(stock) < tonumber(ARGV[1])) then return -1 " +
                    "else return redis.call('decrby', KEYS[1], ARGV[1]) end";

    private static final String LUA_REFUND_SCRIPT = "return redis.call('incrby', KEYS[1], ARGV[1])";

    @Transactional
    public String placeOrder(OrderRequest orderRequest) {
        String sku = orderRequest.getSkuCode();
        String redisKey = "inventory:" + sku;

        if (Boolean.FALSE.equals(redisTemplate.hasKey(redisKey))) {
            try {
                Integer realStock = inventoryClient.getStockQuantity(sku);
                if (realStock != null) redisTemplate.opsForValue().setIfAbsent(redisKey, String.valueOf(realStock));
            } catch (Exception e) { throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE, "Kho bận!"); }
        }

        DefaultRedisScript<Long> deductScript = new DefaultRedisScript<>(LUA_DEDUCT_SCRIPT, Long.class);
        Long result = redisTemplate.execute(deductScript, Collections.singletonList(redisKey), orderRequest.getQuantity().toString());

        if (result == null || result < 0) throw new ResponseStatusException(HttpStatus.CONFLICT, "Hết hàng!");

        try {
            Order order = Order.builder()
                    .orderNumber(UUID.randomUUID().toString())
                    .userId(orderRequest.getUserId() != null ? orderRequest.getUserId() : "GUEST")
                    .totalAmount(orderRequest.getPrice().multiply(BigDecimal.valueOf(orderRequest.getQuantity())))
                    .status("SUCCESS")
                    .createdAt(LocalDateTime.now())
                    .build();

            OrderItem item = OrderItem.builder()
                    .skuCode(sku)
                    .quantity(orderRequest.getQuantity())
                    .priceAtPurchase(orderRequest.getPrice())
                    .order(order)
                    .build();

            order.setOrderItems(Collections.singletonList(item));
            orderRepository.save(order);

            OrderEventDto event = new OrderEventDto(order.getOrderNumber(), sku, orderRequest.getQuantity());
            kafkaTemplate.send("order-placed-topic", event).get();

            return "Đặt thành công! Mã đơn: " + order.getOrderNumber();
        } catch (Exception e) {
            DefaultRedisScript<Long> refundScript = new DefaultRedisScript<>(LUA_REFUND_SCRIPT, Long.class);
            redisTemplate.execute(refundScript, Collections.singletonList(redisKey), orderRequest.getQuantity().toString());
            throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "Lỗi hệ thống!");
        }
    }

    // Thêm phương thức lấy soldCount
    public Long getSoldCountBySkuCode(String skuCode) {
        return orderRepository.sumQuantityBySkuCode(skuCode);
    }
}