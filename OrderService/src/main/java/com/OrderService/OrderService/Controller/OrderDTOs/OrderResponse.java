package com.OrderService.OrderService.Controller.OrderDTOs;

import java.time.Instant;
import java.util.List;

public class OrderResponse {

    private Long id;
    private Long userId;
    private String status;
    private Double totalAmount;
    private Instant createdAt;
    private List<OrderItemResponseDTO> items;

    public OrderResponse() {}

    // Manual Builder implementation (simplified)
    public static OrderResponseBuilder builder() {
        return new OrderResponseBuilder();
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public Double getTotalAmount() {
        return totalAmount;
    }

    public void setTotalAmount(Double totalAmount) {
        this.totalAmount = totalAmount;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(Instant createdAt) {
        this.createdAt = createdAt;
    }

    public List<OrderItemResponseDTO> getItems() {
        return items;
    }

    public void setItems(List<OrderItemResponseDTO> items) {
        this.items = items;
    }

    public static class OrderResponseBuilder {
        private Long id;
        private Long userId;
        private String status;
        private Double totalAmount;
        private Instant createdAt;
        private List<OrderItemResponseDTO> items;

        public OrderResponseBuilder id(Long id) {
            this.id = id;
            return this;
        }

        public OrderResponseBuilder userId(Long userId) {
            this.userId = userId;
            return this;
        }

        public OrderResponseBuilder status(String status) {
            this.status = status;
            return this;
        }

        public OrderResponseBuilder totalAmount(Double totalAmount) {
            this.totalAmount = totalAmount;
            return this;
        }

        public OrderResponseBuilder createdAt(Instant createdAt) {
            this.createdAt = createdAt;
            return this;
        }

        public OrderResponseBuilder items(List<OrderItemResponseDTO> items) {
            this.items = items;
            return this;
        }

        public OrderResponse build() {
            OrderResponse response = new OrderResponse();
            response.id = this.id;
            response.userId = this.userId;
            response.status = this.status;
            response.totalAmount = this.totalAmount;
            response.createdAt = this.createdAt;
            response.items = this.items;
            return response;
        }
    }

    public static class OrderItemResponseDTO {
        private String productName;
        private Integer quantity;
        private Double unitPrice;

        public OrderItemResponseDTO() {}

        // Manual Builder implementation (simplified)
        public static OrderItemResponseDTOBuilder builder() {
            return new OrderItemResponseDTOBuilder();
        }

        public String getProductName() {
            return productName;
        }

        public void setProductName(String productName) {
            this.productName = productName;
        }

        public Integer getQuantity() {
            return quantity;
        }

        public void setQuantity(Integer quantity) {
            this.quantity = quantity;
        }

        public Double getUnitPrice() {
            return unitPrice;
        }

        public void setUnitPrice(Double unitPrice) {
            this.unitPrice = unitPrice;
        }

        public static class OrderItemResponseDTOBuilder {
            private String productName;
            private Integer quantity;
            private Double unitPrice;

            public OrderItemResponseDTOBuilder productName(String productName) {
                this.productName = productName;
                return this;
            }

            public OrderItemResponseDTOBuilder quantity(Integer quantity) {
                this.quantity = quantity;
                return this;
            }

            public OrderItemResponseDTOBuilder unitPrice(Double unitPrice) {
                this.unitPrice = unitPrice;
                return this;
            }

            public OrderItemResponseDTO build() {
                OrderItemResponseDTO response = new OrderItemResponseDTO();
                response.productName = this.productName;
                response.quantity = this.quantity;
                response.unitPrice = this.unitPrice;
                return response;
            }
        }
    }
}