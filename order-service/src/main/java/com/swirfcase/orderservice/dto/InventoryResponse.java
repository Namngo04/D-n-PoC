package com.swirfcase.orderservice.dto;
import lombok.Data;
@Data
public class InventoryResponse {
    private String skuCode;
    private boolean inStock;
}