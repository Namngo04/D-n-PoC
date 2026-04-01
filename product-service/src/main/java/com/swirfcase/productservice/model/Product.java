package com.swirfcase.productservice.model;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.Map;

@Document(collection = "products")
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class Product {
    @Id
    private String id;

    @Indexed // Chỉ để đánh dấu trường này có đánh chỉ mục
    private String skuCode;

    private String name;
    private String category;
    private String brand;
    private String description;
    private String imageUrl;
    private BigDecimal originalPrice;
    private BigDecimal flashSalePrice;
    private String status;        // ACTIVE, DRAFT, ENDED
    private Map<String, String> specifications;
    private LocalDateTime flashSaleStartTime;
    private LocalDateTime flashSaleEndTime;
    private Long soldCount = 0L;
}