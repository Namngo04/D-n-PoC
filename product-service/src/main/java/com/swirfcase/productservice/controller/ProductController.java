package com.swirfcase.productservice.controller;

import com.swirfcase.productservice.dto.ProductRequest;
import com.swirfcase.productservice.dto.ProductResponse;
import com.swirfcase.productservice.model.Category;
import com.swirfcase.productservice.service.ProductService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/products")
@RequiredArgsConstructor
public class ProductController {

    private final ProductService productService;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public void createProduct(@RequestBody ProductRequest productRequest) {
        productService.createProduct(productRequest);
    }

    @GetMapping
    public List<ProductResponse> getAllProducts() {
        return productService.getAllProducts();
    }

    @GetMapping("/{id}")
    public ProductResponse getProductById(@PathVariable String id) {
        return productService.getProductById(id);
    }

    @GetMapping("/active")
    public List<ProductResponse> getActiveProducts() {
        return productService.getProductsByStatus("ACTIVE");
    }

    // ENDPOINT ĐÃ SỬA CHUẨN
    @GetMapping("/categories")
    public List<Category> getCategories() {
        return productService.getAllCategories();
    }
}