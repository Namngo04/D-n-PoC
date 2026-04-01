package com.swirfcase.orderservice.model;

import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "orders")
@Data @AllArgsConstructor @NoArgsConstructor @Builder
public class Order {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // CHỈ CÓ orderNumber LÀ UNIQUE.
    // Tuyệt đối không để unique ở userId vì 1 user mua nhiều đơn.
    @Column(unique = true, nullable = false)
    private String orderNumber;

    @Column(nullable = false)
    private String userId; // Sửa lại cho chuẩn, ko có unique

    private BigDecimal totalAmount;
    private String status;
    private String shippingAddress;
    private String phone;
    private LocalDateTime createdAt;

    // Quan hệ 1-Nhiều: 1 Đơn hàng -> Nhiều Món hàng
    @OneToMany(mappedBy = "order", cascade = CascadeType.ALL, fetch = FetchType.EAGER)
    @JsonManagedReference
    @ToString.Exclude // Ngăn lỗi StackOverflow khi in Log
    private List<OrderItem> orderItems;
}