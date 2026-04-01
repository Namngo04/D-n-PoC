package com.swirfcase.inventoryservice.repository;

import com.swirfcase.inventoryservice.model.Inventory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface InventoryRepository extends JpaRepository<Inventory, Long> {

    // Tìm kiếm thông tin kho theo mã SKU
    Optional<Inventory> findBySkuCode(String skuCode);

    /**
     * HÀM QUAN TRỌNG NHẤT: Trừ kho an toàn (Atomic Update)
     * - stock >= :quantity: Đảm bảo không bao giờ bị âm kho (Overselling).
     * - Trả về số dòng bị ảnh hưởng (Nếu > 0 là thành công, = 0 là hết hàng).
     */
    @Modifying
    @Query("UPDATE Inventory i SET i.stock = i.stock - :quantity " +
            "WHERE i.skuCode = :skuCode AND i.stock >= :quantity")
    int deductStock(@Param("skuCode") String skuCode, @Param("quantity") Integer quantity);

    /**
     * HÀM CỘNG KHO: Dùng khi nhập thêm hàng
     * - Database tự cộng dồn, tránh lỗi khi nhiều admin cùng nhập hàng một lúc.
     */
    @Modifying
    @Query("UPDATE Inventory i SET i.stock = i.stock + :quantity " +
            "WHERE i.skuCode = :skuCode")
    int addStockBySku(@Param("skuCode") String skuCode, @Param("quantity") Integer quantity);
}