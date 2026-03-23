package com.swirfcase.productservice.service;

import com.swirfcase.productservice.dto.ProductRequest;
import com.swirfcase.productservice.dto.ProductResponse;
import com.swirfcase.productservice.exception.ResourceNotFoundException;
import com.swirfcase.productservice.model.Product;
import com.swirfcase.productservice.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class ProductService {

    private final ProductRepository productRepository;

    public void createProduct(ProductRequest productRequest) {
        if (productRepository.existsBySkuCode(productRequest.getSkuCode())) {
            throw new RuntimeException("SKU đã tồn tại!");
        }
        Product product = Product.builder()
                .skuCode(productRequest.getSkuCode())
                .name(productRequest.getName())
                .description(productRequest.getDescription())
                .imageUrl(productRequest.getImageUrl())
                .originalPrice(productRequest.getOriginalPrice())
                .flashSalePrice(productRequest.getFlashSalePrice())
                .flashSaleStartTime(productRequest.getFlashSaleStartTime())
                .flashSaleEndTime(productRequest.getFlashSaleEndTime())
                .status("DRAFT")
                .build();
        productRepository.save(product);
    }

    // --- THÊM HÀM NÀY ---
    public List<ProductResponse> getProductsByStatus(String status) {
        return productRepository.findByStatus(status)
                .stream()
                .map(this::mapToProductResponse)
                .collect(Collectors.toList());
    }

    public List<ProductResponse> getAllProducts() {
        return productRepository.findAll().stream().map(this::mapToProductResponse).collect(Collectors.toList());
    }

    public ProductResponse getProductById(String id) {
        Product product = productRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Not found"));
        return mapToProductResponse(product);
    }

    private ProductResponse mapToProductResponse(Product product) {
        return ProductResponse.builder()
                .id(product.getId())
                .skuCode(product.getSkuCode())
                .name(product.getName())
                .description(product.getDescription())
                .originalPrice(product.getOriginalPrice())
                .flashSalePrice(product.getFlashSalePrice())
                .status(product.getStatus())
                .flashSaleStartTime(product.getFlashSaleStartTime())
                .flashSaleEndTime(product.getFlashSaleEndTime())
                .build();
    }
}