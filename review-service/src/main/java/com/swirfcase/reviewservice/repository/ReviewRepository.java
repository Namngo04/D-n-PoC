package com.swirfcase.reviewservice.repository;

import com.swirfcase.reviewservice.model.Review;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ReviewRepository extends MongoRepository<Review, String> {
    // Phải khớp đúng với tên hàm bạn gọi trong Service
    List<Review> findByProductId(String productId);
    List<Review> findByUserId(String userId);

    // Hàm bạn đã có sẵn
    List<Review> findByProductIdOrderByCreatedAtDesc(String productId);
}