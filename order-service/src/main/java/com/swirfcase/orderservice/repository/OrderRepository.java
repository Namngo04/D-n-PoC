package com.swirfcase.orderservice.repository;

import com.swirfcase.orderservice.model.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {
    // Lấy danh sách đơn hàng của 1 user
    List<Order> findByUserIdOrderByCreatedAtDesc(String userId);

    // QUAN TRỌNG: Tìm chính xác 1 đơn hàng theo mã (Dùng cho trang Chi tiết)
    Optional<Order> findByOrderNumber(String orderNumber);

    // Tính tổng số lượng đã bán của một SKU (chỉ tính đơn SUCCESS)
    @Query("SELECT COALESCE(SUM(oi.quantity), 0) FROM Order o JOIN o.orderItems oi WHERE oi.skuCode = :skuCode AND o.status = 'SUCCESS'")
    Long sumQuantityBySkuCode(@Param("skuCode") String skuCode);
}