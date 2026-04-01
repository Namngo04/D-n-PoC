package com.swirfcase.productservice.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.Map;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ProductRequest {
    private String skuCode;
    private String name;
    private String category;
    private String brand;         // THÊM TRƯỜNG NÀY
    private String description;
    private String imageUrl;
    private BigDecimal originalPrice;
    private BigDecimal flashSalePrice;
    private Map<String, String> specifications; // THÊM TRƯỜNG NÀY
    private LocalDateTime flashSaleStartTime;
    private LocalDateTime flashSaleEndTime;
}