package com.OrderService.OrderService.Controller;

import com.OrderService.OrderService.Controller.OrderDTOs.OrderRequest;
import com.OrderService.OrderService.Controller.OrderDTOs.OrderResponse;
import com.OrderService.OrderService.Service.OrderService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.NoSuchElementException;

@RestController
@RequestMapping("/orders")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    // Helper method to safely extract and validate the User ID
    private Long getValidUserId(String userIdHeader) {
        if (userIdHeader == null || userIdHeader.trim().isEmpty()) {
            // Throw a 401/403 if the ID is critical and missing
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "X-User-Id header is required for authentication.");
        }
        try {
            return Long.parseLong(userIdHeader.trim());
        } catch (NumberFormatException e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid format for X-User-Id.");
        }
    }

    // POST /orders
    @PostMapping
    public ResponseEntity<OrderResponse> createOrder(
            @RequestBody OrderRequest orderRequest,
            // 🎯 Read the header as a String, handling missing/invalid cases manually
            @RequestHeader(value = "X-User-Id", required = false) String userIdHeader
    ) {
        Long authenticatedUserId = getValidUserId(userIdHeader);
        OrderResponse response = orderService.createOrder(orderRequest, authenticatedUserId);
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    // GET /orders (View Own Order History)
    @GetMapping
    public ResponseEntity<List<OrderResponse>> getOwnOrderHistory(
            @RequestHeader(value = "X-User-Id", required = false) String userIdHeader
    ) {
        Long userId = getValidUserId(userIdHeader);
        List<OrderResponse> orderHistory = orderService.getOrdersByUserId(userId);
        if (orderHistory.isEmpty()) {
            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        }
        return ResponseEntity.ok(orderHistory);
    }

    // GET /orders/{orderId} (View Specific Order Details)
    @GetMapping("/{orderId}")
    public ResponseEntity<OrderResponse> getSpecificOrderDetails(
            @PathVariable Long orderId,
            @RequestHeader(value = "X-User-Id", required = false) String userIdHeader
    ) {
        Long userId = getValidUserId(userIdHeader);
        try {
            OrderResponse orderDetails = orderService.getOrderDetails(orderId, userId);
            return ResponseEntity.ok(orderDetails);
        } catch (NoSuchElementException e) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }

    // DELETE /orders/{orderId}/cancel (Cancel Order)
    @DeleteMapping("/{orderId}/cancel")
    public ResponseEntity<OrderResponse> cancelOrder(
            @PathVariable Long orderId,
            @RequestHeader(value = "X-User-Id", required = false) String userIdHeader
    ) {
        Long userId = getValidUserId(userIdHeader);
        try {
            OrderResponse cancelledOrder = orderService.cancelOrder(orderId, userId);
            return ResponseEntity.ok(cancelledOrder);
        } catch (NoSuchElementException e) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        } catch (IllegalStateException e) {
            return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
        }
    }
}