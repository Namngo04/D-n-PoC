package com.swirfcase.orderservice.controller;

import com.swirfcase.orderservice.dto.OrderRequest;
import com.swirfcase.orderservice.model.Order;
import com.swirfcase.orderservice.repository.OrderRepository;
import com.swirfcase.orderservice.service.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;

@RestController
@RequestMapping("/api/v1/orders")
@RequiredArgsConstructor
public class OrderController {

    private final OrderService orderService;
    private final OrderRepository orderRepository;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public String placeOrder(@RequestBody OrderRequest orderRequest) {
        return orderService.placeOrder(orderRequest);
    }

    @GetMapping("/user/{userId}")
    @ResponseStatus(HttpStatus.OK)
    public List<Order> getOrdersByUserId(@PathVariable String userId) {
        return orderRepository.findByUserIdOrderByCreatedAtDesc(userId);
    }

    // API Lấy chi tiết đơn hàng (Dùng cho trang OrderDetailPage)
    @GetMapping("/detail/{orderNumber}")
    @ResponseStatus(HttpStatus.OK)
    public Order getOrderByNumber(@PathVariable String orderNumber) {
        return orderRepository.findByOrderNumber(orderNumber)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Không thấy đơn hàng"));
    }

    // API Lấy số lượng đã bán (Dùng cho trang chủ hiện thanh progress bar)
    @GetMapping("/sold/{skuCode}")
    public Long getSoldCount(@PathVariable String skuCode) {
        return orderService.getSoldCountBySkuCode(skuCode);
    }
}