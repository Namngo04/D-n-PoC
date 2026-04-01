package com.swirfcase.reviewservice.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ReviewRequest {
    private String productId;
    private String userId;
    private String userName;
    private Integer rating;
    private String comment;
    // Có thể thêm verifiedPurchase nếu cần
}