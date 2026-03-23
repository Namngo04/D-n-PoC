package com.swirfcase.inventoryservice.service;

import com.swirfcase.inventoryservice.dto.InventoryRequest;
import com.swirfcase.inventoryservice.dto.InventoryResponse;
import com.swirfcase.inventoryservice.model.Inventory;
import com.swirfcase.inventoryservice.repository.InventoryRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

@Service
@RequiredArgsConstructor
@Slf4j
public class InventoryService {

    private final InventoryRepository inventoryRepository;

    @Transactional
    public void addStock(InventoryRequest request) {
        Optional<Inventory> existingInventory = inventoryRepository.findBySkuCode(request.getSkuCode());

        if (existingInventory.isPresent()) {
            Inventory inv = existingInventory.get();
            inv.setStock(inv.getStock() + request.getStock());
            inventoryRepository.save(inv);
            log.info("Cập nhật kho thành công cho SKU: {}, tồn hiện tại: {}", request.getSkuCode(), inv.getStock());
        } else {
            Inventory newInv = Inventory.builder()
                    .skuCode(request.getSkuCode())
                    .stock(request.getStock())
                    .build();
            inventoryRepository.save(newInv);
            log.info("Khởi tạo kho thành công cho SKU: {} với số lượng {}", request.getSkuCode(), request.getStock());
        }
    }

    @Transactional(readOnly = true)
    public InventoryResponse isInStock(String skuCode) {
        return inventoryRepository.findBySkuCode(skuCode)
                .map(inventory -> InventoryResponse.builder()
                        .skuCode(inventory.getSkuCode())
                        .inStock(inventory.getStock() > 0)
                        .build())
                .orElse(InventoryResponse.builder()
                        .skuCode(skuCode)
                        .inStock(false)
                        .build());
    }

    // --- MỚI THÊM: Trả về số lượng kho thực tế ---
    @Transactional(readOnly = true)
    public Integer getStockQuantity(String skuCode) {
        return inventoryRepository.findBySkuCode(skuCode)
                .map(Inventory::getStock)
                .orElse(0); // Nếu không có trong kho thì trả về 0
    }
}