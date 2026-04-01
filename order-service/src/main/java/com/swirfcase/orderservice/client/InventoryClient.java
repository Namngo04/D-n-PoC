package com.swirfcase.orderservice.client;

import com.swirfcase.orderservice.dto.InventoryResponse;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(name = "inventory-service")
public interface InventoryClient {

    @GetMapping("/api/v1/inventory/{skuCode}")
    InventoryResponse isInStock(@PathVariable("skuCode") String skuCode);

    // Hàm cực kỳ quan trọng để phục vụ cơ chế Lazy Loading nạp kho lên Redis
    @GetMapping("/api/v1/inventory/stock/{skuCode}")
    Integer getStockQuantity(@PathVariable("skuCode") String skuCode);
}