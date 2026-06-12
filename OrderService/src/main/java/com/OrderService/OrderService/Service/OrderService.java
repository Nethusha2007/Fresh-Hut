package com.OrderService.OrderService.Service;

import com.OrderService.OrderService.Controller.OrderDTOs.OrderRequest;
import com.OrderService.OrderService.Controller.OrderDTOs.OrderResponse;
import com.OrderService.OrderService.Controller.OrderDTOs.OrderResponse.OrderItemResponseDTO;
import com.OrderService.OrderService.Data.Order;
import com.OrderService.OrderService.Data.OrderItem;
import com.OrderService.OrderService.Data.OrderRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.reactive.function.client.WebClient;

import java.time.Instant;
import java.util.List;
import java.util.NoSuchElementException;
import java.util.stream.Collectors;

@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final WebClient identityWebClient;
    private final WebClient catalogWebClient;

    // Manual Constructor Injection
    public OrderService(
            OrderRepository orderRepository,
            WebClient identityWebClient,
            WebClient catalogWebClient
    ) {
        this.orderRepository = orderRepository;
        this.identityWebClient = identityWebClient;
        this.catalogWebClient = catalogWebClient;
    }

    @Transactional
    public OrderResponse createOrder(OrderRequest orderRequest, Long authenticatedUserId) {
        // 1. Calculate Total
        Double totalAmount = orderRequest.getItems().stream()
                .mapToDouble(item -> item.getPrice() * item.getQuantity())
                .sum();

        // 2. Build Order Parent
        Order order = Order.builder()
                .userId(authenticatedUserId)
                .totalAmount(totalAmount)
                .status("CREATED")
                .createdAt(Instant.now())
                .build();

        // 3. Map Items AND Fetch Real Name from Catalog Service
        List<OrderItem> orderItems = orderRequest.getItems().stream()
                .map(itemDto -> {

                    // 🌐 CALL CATALOG SERVICE HERE
                    String fetchedProductName = "Unknown Product";
                    try {
                        // Assumes Catalog Service has GET /products/{id}
                        ProductDTO product = catalogWebClient.get()
                                .uri("/products/" + itemDto.getProductId())
                                .retrieve()
                                .bodyToMono(ProductDTO.class)
                                .block(); // Block is acceptable here for simplicity

                        if (product != null && product.getName() != null) {
                            fetchedProductName = product.getName();
                        }
                    } catch (Exception e) {
                        System.err.println("Failed to fetch product name for ID " + itemDto.getProductId());
                        // Fallback to "Unknown Product" if Catalog is down
                    }

                    return OrderItem.builder()
                            .productId(itemDto.getProductId())
                            .productName(fetchedProductName) // ✅ Real Name Used Here
                            .quantity(itemDto.getQuantity())
                            .unitPrice(itemDto.getPrice())
                            .order(order)
                            .build();
                })
                .collect(Collectors.toList());

        // 4. Set links and save
        order.setItems(orderItems);
        Order savedOrder = orderRepository.save(order);

        return mapToOrderResponse(savedOrder);
    }

    // ... (Existing getOrdersByUserId, getOrderDetails, cancelOrder methods remain the same) ...
    @Transactional(readOnly = true)
    public List<OrderResponse> getOrdersByUserId(Long userId) {
        return orderRepository.findOrdersWithItemsByUserId(userId).stream()
                .map(this::mapToOrderResponse)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public OrderResponse getOrderDetails(Long orderId, Long userId) {
        Order order = orderRepository.findByIdAndUserIdWithItems(orderId, userId)
                .orElseThrow(() -> new NoSuchElementException("Order not found or access denied for ID: " + orderId));
        return mapToOrderResponse(order);
    }

    @Transactional
    public OrderResponse cancelOrder(Long orderId, Long userId) {
        Order order = orderRepository.findByIdAndUserIdWithItems(orderId, userId)
                .orElseThrow(() -> new NoSuchElementException("Order not found or access denied for ID: " + orderId));

        if (!"CREATED".equals(order.getStatus())) {
            throw new IllegalStateException("Order ID " + orderId + " cannot be cancelled because its status is " + order.getStatus());
        }

        order.setStatus("CANCELLED");
        Order updatedOrder = orderRepository.save(order);
        return mapToOrderResponse(updatedOrder);
    }

    private OrderResponse mapToOrderResponse(Order order) {
        List<OrderItemResponseDTO> itemDtos = order.getItems().stream()
                .map(item -> OrderItemResponseDTO.builder()
                        .productName(item.getProductName())
                        .quantity(item.getQuantity())
                        .unitPrice(item.getUnitPrice())
                        .build())
                .collect(Collectors.toList());

        return OrderResponse.builder()
                .id(order.getId())
                .userId(order.getUserId())
                .createdAt(order.getCreatedAt())
                .status(order.getStatus())
                .totalAmount(order.getTotalAmount())
                .items(itemDtos)
                .build();
    }

    // --- Inner Class to map Catalog Service Response ---
    // This matches the JSON returned by your Catalog Service
    public static class ProductDTO {
        private Long id;
        private String name;

        // Manual Getters and Setters
        public Long getId() { return id; }
        public void setId(Long id) { this.id = id; }
        public String getName() { return name; }
        public void setName(String name) { this.name = name; }
    }
}