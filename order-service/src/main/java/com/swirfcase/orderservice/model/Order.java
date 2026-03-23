package com.swirfcase.orderservice.model;

import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "orders")
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class Order {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false)
    private String orderNumber; // Mã đơn hàng (UUID)

    private String skuCode;     // Mã sản phẩm khách mua
    private BigDecimal price;    // Giá mua tại thời điểm đó
    private Integer quantity;    // Số lượng
    private String userId;      // ID người mua
    private String status;      // PENDING, SUCCESS, FAILED
    private LocalDateTime createdAt;
}