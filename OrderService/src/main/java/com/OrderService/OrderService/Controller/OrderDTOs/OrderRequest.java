package com.OrderService.OrderService.Controller.OrderDTOs;

import java.util.List;

public class OrderRequest {
    private List<OrderItemDTO> items;

    public List<OrderItemDTO> getItems() {
        return items;
    }

    public void setItems(List<OrderItemDTO> items) {
        this.items = items;
    }
}