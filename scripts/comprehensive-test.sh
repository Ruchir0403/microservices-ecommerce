#!/bin/bash

echo "Starting Comprehensive Microservices Test..."
echo "============================================"

# Wait for services to be ready
echo "Waiting for services to start..."
sleep 30

# Test Health Endpoints
echo -e "\n1. Testing Health Endpoints:"
services=("auth-service:3001" "order-service:3002" "product-service:3003" "notification-service:3004" "email-service:3005")
for service in "${services[@]}"; do
    name=${service%:*}
    port=${service#*:}
    if curl -f "http://localhost:$port/health" >/dev/null 2>&1; then
        echo "✅ $name is healthy"
    else
        echo "❌ $name is not responding"
    fi
done

# Test Auth Service
echo -e "\n2. Testing Auth Service:"
REGISTER_RESPONSE=$(curl -s -X POST http://localhost/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123","name":"Test User"}')

echo "Register Response: $REGISTER_RESPONSE"

LOGIN_RESPONSE=$(curl -s -X POST http://localhost/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}')

echo "Login Response: $LOGIN_RESPONSE"

TOKEN=$(echo $LOGIN_RESPONSE | grep -o '"token":"[^"]*' | cut -d'"' -f4)
echo "JWT Token: $TOKEN"

# Test Product Service
echo -e "\n3. Testing Product Service:"
PRODUCTS_RESPONSE=$(curl -s http://localhost/api/products)
echo "Products: $PRODUCTS_RESPONSE"

# Test Order Service
echo -e "\n4. Testing Order Service:"
ORDER_DATA='{
  "userId": "1",
  "items": [
    {
      "productId": "1",
      "productName": "Test Product",
      "quantity": 2,
      "price": 29.99
    }
  ],
  "totalAmount": 59.98
}'

ORDER_RESPONSE=$(curl -s -X POST http://localhost/api/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d "$ORDER_DATA")

echo "Order Created: $ORDER_RESPONSE"

# Test Aggregated Health
echo -e "\n5. Testing Aggregated Health:"
AGGREGATED_HEALTH=$(curl -s http://localhost:8080/health)
echo "Aggregated Health: $AGGREGATED_HEALTH"

echo -e "\n============================================"
echo "Comprehensive test completed!"