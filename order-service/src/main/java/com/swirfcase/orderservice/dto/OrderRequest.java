package com.swirfcase.orderservice.dto;

import lombok.*;
import java.math.BigDecimal;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class OrderRequest {
    private String skuCode;
    private BigDecimal price;
    private Integer quantity;
    private String userId;
}