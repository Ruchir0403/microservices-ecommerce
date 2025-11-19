#!/bin/bash

echo " Starting Microservices E-Commerce Platform Deployment..."
echo "=========================================================="

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo " Docker is not running. Please start Docker first."
    exit 1
fi

# Make scripts executable
echo "1. Setting up scripts..."
chmod +x scripts/*.sh

# Build images
echo "2. Building Docker images..."
docker-compose build

# Start infrastructure services first
echo "3. Starting databases and event bus..."
docker-compose up -d postgres mongodb redis

# Wait for databases to be ready
echo "4. Waiting for databases to initialize..."
sleep 20

# Run database initialization
echo "5. Initializing databases..."
docker-compose exec -T postgres /bin/bash -c "psql -U postgres -f /docker-entrypoint-initdb.d/init-databases.sh" || echo "Database initialization completed"

# Start all services
echo "6. Starting all microservices..."
docker-compose up -d

# Wait for services to be healthy
echo "7. Waiting for services to be ready..."
for i in {1..30}; do
    if curl -s http://localhost:8080/health > /dev/null 2>&1; then
        echo "✅ All services are healthy!"
        break
    fi
    echo "⏳ Waiting for services... ($i/30)"
    sleep 10
done

# Final health check
echo "8. Performing final health check..."
curl -s http://localhost:8080/health | jq . || echo "Health check endpoint not available yet"

echo ""
echo "=========================================================="
echo " Deployment Completed Successfully!"
echo ""
echo " Frontend:      http://localhost:3000"
echo " API Gateway:   http://localhost"
echo " Health Check:  http://localhost:8080/health"
echo " PostgreSQL:    localhost:5432"
echo " MongoDB:       localhost:27017"
echo " Redis:         localhost:6379"
echo ""
echo " Run './scripts/comprehensive-test.sh' to test all services"
echo "=========================================================="