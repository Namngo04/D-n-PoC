package com.swirfcase.inventoryservice.controller;

import com.swirfcase.inventoryservice.dto.InventoryRequest;
import com.swirfcase.inventoryservice.dto.InventoryResponse;
import com.swirfcase.inventoryservice.service.InventoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/inventory")
@RequiredArgsConstructor
public class InventoryController {

    private final InventoryService inventoryService;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public String addStock(@RequestBody InventoryRequest request) {
        inventoryService.addStock(request);
        return "Nhập kho thành công!";
    }

    @GetMapping("/{skuCode}")
    @ResponseStatus(HttpStatus.OK)
    public InventoryResponse isInStock(@PathVariable("skuCode") String skuCode) {
        return inventoryService.isInStock(skuCode);
    }

    // --- MỚI THÊM: Cổng lấy số lượng tồn kho ---
    @GetMapping("/stock/{skuCode}")
    @ResponseStatus(HttpStatus.OK)
    public Integer getStockQuantity(@PathVariable("skuCode") String skuCode) {
        return inventoryService.getStockQuantity(skuCode);
    }
}