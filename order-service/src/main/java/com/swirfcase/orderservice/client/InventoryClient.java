package com.swirfcase.orderservice.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

// Nhờ Eureka tìm service có tên là 'inventory-service'
@FeignClient(name = "inventory-service")
public interface InventoryClient {

    @GetMapping("/api/v1/inventory/stock/{skuCode}")
    Integer getStockQuantity(@PathVariable("skuCode") String skuCode);
}