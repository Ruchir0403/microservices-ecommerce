package com.ecommerce.order.service;

import com.ecommerce.order.model.Order;
import com.ecommerce.order.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class OrderService {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private RedisTemplate<String, Object> redisTemplate;

    @Autowired
    private ProductValidationService productValidationService;

    public Order createOrder(Order order) {
        // Validate products before creating order
        for (Order.OrderItem item : order.getItems()) {
            if (!productValidationService.validateProduct(item.getProductId())) {
                throw new RuntimeException("Invalid product: " + item.getProductId());
            }
            if (!productValidationService.checkStockAvailability(item.getProductId(), item.getQuantity())) {
                throw new RuntimeException("Insufficient stock for product: " + item.getProductId());
            }
        }

        order.setCreatedAt(LocalDateTime.now());
        order.setStatus("PENDING");
        Order savedOrder = orderRepository.save(order);
        
        // Publish event asynchronously
        publishOrderCreatedEvent(savedOrder);
        
        return savedOrder;
    }

    @Async
    public void publishOrderCreatedEvent(Order order) {
        try {
            OrderEvent event = new OrderEvent();
            event.setType("ORDER_CREATED");
            event.setData(order);
            event.setTimestamp(LocalDateTime.now());
            
            redisTemplate.convertAndSend("events", event);
            System.out.println("Published ORDER_CREATED event for order: " + order.getId());
        } catch (Exception e) {
            System.err.println("Failed to publish order event: " + e.getMessage());
        }
    }

    public List<Order> getUserOrders(String userId) {
        return orderRepository.findByUserId(userId);
    }

    public Optional<Order> getOrder(String orderId) {
        return orderRepository.findById(orderId);
    }

    public Order updateOrderStatus(String orderId, String status) {
        Optional<Order> orderOpt = orderRepository.findById(orderId);
        if (orderOpt.isPresent()) {
            Order order = orderOpt.get();
            order.setStatus(status);
            order.setUpdatedAt(LocalDateTime.now());
            
            Order updatedOrder = orderRepository.save(order);
            
            // Publish status update event
            publishOrderStatusUpdatedEvent(updatedOrder);
            
            return updatedOrder;
        }
        throw new RuntimeException("Order not found: " + orderId);
    }

    @Async
    public void publishOrderStatusUpdatedEvent(Order order) {
        try {
            OrderEvent event = new OrderEvent();
            event.setType("ORDER_UPDATED");
            event.setData(order);
            event.setTimestamp(LocalDateTime.now());
            
            redisTemplate.convertAndSend("events", event);
            System.out.println("Published ORDER_UPDATED event for order: " + order.getId());
        } catch (Exception e) {
            System.err.println("Failed to publish order status update event: " + e.getMessage());
        }
    }

    public static class OrderEvent {
        private String type;
        private Object data;
        private LocalDateTime timestamp;
        
        public String getType() { return type; }
        public void setType(String type) { this.type = type; }
        
        public Object getData() { return data; }
        public void setData(Object data) { this.data = data; }
        
        public LocalDateTime getTimestamp() { return timestamp; }
        public void setTimestamp(LocalDateTime timestamp) { this.timestamp = timestamp; }
    }
}