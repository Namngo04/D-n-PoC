package com.swirfcase.reviewservice.controller;

import com.swirfcase.reviewservice.dto.ReviewRequest;
import com.swirfcase.reviewservice.dto.ReviewResponse;
import com.swirfcase.reviewservice.service.ReviewService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/v1/reviews")
@RequiredArgsConstructor
public class ReviewController {

    private final ReviewService reviewService;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ReviewResponse createReview(@RequestBody ReviewRequest request, Principal principal) {
        // Lấy thông tin người dùng từ Principal (sẽ có sau khi login)
        String userId = principal != null ? principal.getName() : "anonymous";
        String userName = principal != null ? principal.getName() : "Khách";
        // TODO: có thể gọi user-service để lấy tên đầy đủ, tạm thời dùng email
        return reviewService.createReview(request, userId, userName);
    }

    @GetMapping("/product/{productId}")
    public List<ReviewResponse> getReviewsByProduct(@PathVariable String productId) {
        return reviewService.getReviewsByProduct(productId);
    }

    @GetMapping("/user/{userId}")
    public List<ReviewResponse> getReviewsByUser(@PathVariable String userId) {
        return reviewService.getReviewsByUser(userId);
    }
}