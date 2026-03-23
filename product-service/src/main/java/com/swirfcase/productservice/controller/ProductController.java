package com.swirfcase.productservice.controller;

import com.swirfcase.productservice.dto.ProductRequest;
import com.swirfcase.productservice.dto.ProductResponse;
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
    public String createProduct(@RequestBody ProductRequest productRequest) {
        productService.createProduct(productRequest);
        return "Sản phẩm Flash Sale đã được tạo thành công!";
    }

    @GetMapping
    @ResponseStatus(HttpStatus.OK)
    public List<ProductResponse> getAllProducts() {
        return productService.getAllProducts();
    }

    @GetMapping("/{id}")
    @ResponseStatus(HttpStatus.OK)
    public ProductResponse getProductById(@PathVariable("id") String id) {
        return productService.getProductById(id);
    }

    // --- MỚI THÊM: API lấy danh sách sản phẩm HOT (ACTIVE) ---
    @GetMapping("/active")
    @ResponseStatus(HttpStatus.OK)
    public List<ProductResponse> getActiveProducts() {
        return productService.getProductsByStatus("ACTIVE");
    }
}