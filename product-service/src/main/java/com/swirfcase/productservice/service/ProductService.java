package com.swirfcase.productservice.service;

import com.swirfcase.productservice.dto.ProductRequest;
import com.swirfcase.productservice.dto.ProductResponse;
import com.swirfcase.productservice.model.Category;
import com.swirfcase.productservice.model.Product;
import com.swirfcase.productservice.repository.CategoryRepository;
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
    private final CategoryRepository categoryRepository;

    public void createProduct(ProductRequest productRequest) {
        Product product = Product.builder()
                .skuCode(productRequest.getSkuCode())
                .name(productRequest.getName())
                .category(productRequest.getCategory())
                .brand(productRequest.getBrand()) // Thêm brand
                .description(productRequest.getDescription())
                .imageUrl(productRequest.getImageUrl())
                .originalPrice(productRequest.getOriginalPrice())
                .flashSalePrice(productRequest.getFlashSalePrice())
                .specifications(productRequest.getSpecifications()) // Thêm specs khi tạo
                .flashSaleStartTime(productRequest.getFlashSaleStartTime())
                .flashSaleEndTime(productRequest.getFlashSaleEndTime())
                .status("ACTIVE")
                .soldCount(0L)
                .build();
        productRepository.save(product);
        log.info("Đã tạo sản phẩm thành công: {}", product.getSkuCode());
    }

    public List<ProductResponse> getAllProducts() {
        return productRepository.findAll().stream()
                .map(this::mapToProductResponse)
                .collect(Collectors.toList());
    }

    public List<ProductResponse> getProductsByStatus(String status) {
        return productRepository.findByStatus(status).stream()
                .map(this::mapToProductResponse)
                .collect(Collectors.toList());
    }

    public ProductResponse getProductById(String id) {
        return productRepository.findById(id)
                .map(this::mapToProductResponse)
                .orElse(null);
    }

    public List<Category> getAllCategories() {
        return categoryRepository.findAll();
    }

    private ProductResponse mapToProductResponse(Product product) {
        // SỬA LỖI TẠI ĐÂY: Thêm tất cả các trường bị thiếu vào mapping
        return ProductResponse.builder()
                .id(product.getId())
                .skuCode(product.getSkuCode())
                .name(product.getName())
                .category(product.getCategory())
                .brand(product.getBrand()) // 1. Thêm brand
                .description(product.getDescription())
                .imageUrl(product.getImageUrl())
                .originalPrice(product.getOriginalPrice())
                .flashSalePrice(product.getFlashSalePrice())
                .status(product.getStatus())
                .specifications(product.getSpecifications()) // 2. THÔNG SỐ KỸ THUẬT (Cực kỳ quan trọng)
                .flashSaleStartTime(product.getFlashSaleStartTime()) // 3. Thời gian bắt đầu
                .flashSaleEndTime(product.getFlashSaleEndTime())     // 4. Thời gian kết thúc
                .soldCount(product.getSoldCount())             // 5. Số lượng đã bán
                .build();
    }
}