package com.swirfcase.orderservice.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;

import java.util.List;
import java.util.Map;

// Nhờ Eureka tìm service có tên là 'product-service'
@FeignClient(name = "product-service")
public interface ProductClient {

    @GetMapping("/api/v1/products/active")
    List<Map<String, Object>> getActiveProducts();
}