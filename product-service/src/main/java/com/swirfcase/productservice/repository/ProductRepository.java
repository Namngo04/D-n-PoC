package com.swirfcase.productservice.repository;

import com.swirfcase.productservice.model.Product;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.List;

public interface ProductRepository extends MongoRepository<Product, String> {
    List<Product> findByStatus(String status);
    boolean existsBySkuCode(String skuCode);
    List<Product> findByCategory(String category);
}