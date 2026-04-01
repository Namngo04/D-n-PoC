package com.swirfcase.reviewservice.model;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;

@Document(collection = "reviews")
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class Review {
    @Id
    private String id;

    @Indexed
    private String productId;    // ID sản phẩm từ product-service

    private String userId;       // email người dùng
    private String userName;     // tên người dùng (lấy từ token)
    private int rating;          // 1-5
    private String comment;

    private LocalDateTime createdAt;
}