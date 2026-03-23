package com.swirfcase.productservice.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Document(collection = "products")
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class Product {
    @Id
    private String id;

    @Indexed(unique = true) // Đảm bảo không bao giờ trùng mã SKU trong Database
    private String skuCode;

    private String name;
    private String description;
    private String imageUrl;

    private BigDecimal originalPrice;
    private BigDecimal flashSalePrice;

    private String status; // DRAFT, ACTIVE, ENDED

    private LocalDateTime flashSaleStartTime;
    private LocalDateTime flashSaleEndTime;
}