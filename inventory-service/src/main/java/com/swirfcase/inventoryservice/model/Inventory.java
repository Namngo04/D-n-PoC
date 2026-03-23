package com.swirfcase.inventoryservice.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "inventory")
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class Inventory {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false)
    private String skuCode;

    private Integer stock;

    @Version // Hibernate sẽ dùng trường này để đảm bảo không có 2 request cùng sửa 1 dòng data một lúc
    private Long version;
}