package com.ecommerce.order.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.Map;

@Service
public class ProductValidationService {

    @Autowired
    private RestTemplate restTemplate;

    public boolean validateProduct(String productId) {
        try {
            String productServiceUrl = "http://product-service:3003/products/" + productId;
            ResponseEntity<String> response = restTemplate.getForEntity(productServiceUrl, String.class);
            return response.getStatusCode().is2xxSuccessful();
        } catch (Exception e) {
            System.err.println("Product validation failed for " + productId + ": " + e.getMessage());
            return false;
        }
    }

    public boolean checkStockAvailability(String productId, Integer quantity) {
        try {
            String url = "http://product-service:3003/products/" + productId;
            ResponseEntity<Map> response = restTemplate.getForEntity(url, Map.class);
            if (response.getStatusCode().is2xxSuccessful()) {
                Map product = response.getBody();
                Integer stock = (Integer) product.get("stock");
                return stock != null && stock >= quantity;
            }
            return false;
        } catch (Exception e) {
            System.err.println("Stock check failed for " + productId + ": " + e.getMessage());
            return false;
        }
    }
}