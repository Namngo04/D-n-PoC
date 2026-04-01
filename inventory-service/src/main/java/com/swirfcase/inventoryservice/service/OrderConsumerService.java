package com.swirfcase.inventoryservice.service;

import com.swirfcase.inventoryservice.dto.OrderEventDto;
import com.swirfcase.inventoryservice.repository.InventoryRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Slf4j
public class OrderConsumerService {

    private final InventoryRepository inventoryRepository;

    @KafkaListener(topics = "order-placed-topic", groupId = "inventory-group")
    @Transactional
    public void handleOrderPlacedEvent(OrderEventDto event) {
        log.info(">>> [KAFKA RECEIVE] Nhận tin nhắn trừ kho: SKU {} | SL {} | Mã đơn {}",
                event.getSkuCode(), event.getQuantity(), event.getOrderNumber());

        try {
            // Bước 1: Trừ kho trực tiếp dưới Database (Sử dụng câu lệnh UPDATE ... WHERE stock >= quantity)
            // Cách này giúp chặn Race Condition và chống bán âm hàng tuyệt đối.
            int updatedRows = inventoryRepository.deductStock(event.getSkuCode(), event.getQuantity());

            if (updatedRows > 0) {
                log.info(">>> [POSTGRES SUCCESS] Đã trừ kho thực tế cho mã đơn: {}", event.getOrderNumber());
            } else {
                // Nhánh này xảy ra nếu kho không đủ hoặc mã SKU không tồn tại
                log.error(">>> [POSTGRES FAILED] Thất bại khi trừ kho SKU: {}. Lý do: Hết hàng hoặc sai mã SKU.", event.getSkuCode());

                // Lưu ý: Ở hệ thống thực tế, lúc này bạn nên bắn 1 event "CANCEL_ORDER" ngược lại cho Order-Service.
            }

        } catch (Exception e) {
            log.error(">>> [SYSTEM ERROR] Lỗi khi cập nhật Database: {}", e.getMessage());

            // CỰC KỲ QUAN TRỌNG: Phải ném lỗi ra ngoài để Kafka không "đánh dấu đã đọc".
            // Khi đó Kafka sẽ tự động Retry (gửi lại) tin nhắn này sau vài giây.
            throw new RuntimeException("Lỗi hệ thống khi xử lý Kafka Message", e);
        }
    }
}