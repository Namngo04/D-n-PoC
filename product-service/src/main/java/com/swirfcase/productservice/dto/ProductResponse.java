package com.swirfcase.productservice.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.Map;

@Data @Builder @AllArgsConstructor @NoArgsConstructor
public class ProductResponse {
    private String id;
    private String skuCode;
    private String name;
    private String category;
    private String brand;
    private String description;
    private String imageUrl;
    private BigDecimal originalPrice;
    private BigDecimal flashSalePrice;
    private String status;
    private Map<String, String> specifications;
    private LocalDateTime flashSaleStartTime;
    private LocalDateTime flashSaleEndTime;
    private Long soldCount; // Thêm trường này
}