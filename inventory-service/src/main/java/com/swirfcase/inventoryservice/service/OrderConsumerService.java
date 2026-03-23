package com.swirfcase.inventoryservice.service;

import com.swirfcase.inventoryservice.repository.InventoryRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Map;

@Service
@RequiredArgsConstructor
@Slf4j
public class OrderConsumerService {

    private final InventoryRepository inventoryRepository;

    @KafkaListener(topics = "order-placed-topic")
    @Transactional
    public void handleOrderPlacedEvent(Map<String, Object> message) {
        String skuCode = (String) message.get("skuCode");
        Integer quantity = (Integer) message.get("quantity");

        log.info(">>> [KAFKA RECEIVE] Đang xử lý trừ kho thực tế cho SKU: {} | Số lượng: {}", skuCode, quantity);

        // Tìm trong Postgres và trừ kho thật
        inventoryRepository.findBySkuCode(skuCode).ifPresent(inventory -> {
            inventory.setStock(inventory.getStock() - quantity);
            inventoryRepository.save(inventory);
            log.info(">>> [POSTGRES DONE] Kho thật SKU: {} đã cập nhật còn: {}", skuCode, inventory.getStock());
        });
    }
}