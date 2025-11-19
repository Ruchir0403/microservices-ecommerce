#!/bin/bash

# Test Auth Service
echo "Testing Auth Service..."
curl -X POST http://localhost/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123","name":"Test User"}'

# Test Product Service
echo -e "\nTesting Product Service..."
curl -X POST http://localhost/api/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Product","price":29.99,"stock":100}'

# Test Order Service
echo -e "\nTesting Order Service..."
curl -X POST http://localhost/api/orders \
  -H "Content-Type: application/json" \
  -d '{"userId":"1","items":[{"productId":"1","productName":"Test Product","quantity":2,"price":29.99}],"totalAmount":59.98}'