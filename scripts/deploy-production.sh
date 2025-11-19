#!/bin/bash

set -e

echo " Starting Production Deployment..."
echo "====================================="

# Load environment variables
if [ -f .env ]; then
    export $(cat .env | xargs)
fi

# Build and push images (in real scenario)
echo "1. Building Docker images..."
docker-compose build

# Run database migrations
echo "2. Initializing databases..."
docker-compose up -d postgres mongodb redis
sleep 20

# Start all services
echo "3. Starting all services..."
docker-compose up -d

# Wait for services to be ready
echo "4. Waiting for services to be healthy..."
for i in {1..30}; do
    if curl -f http://localhost:8080/health >/dev/null 2>&1; then
        echo "✅ All services are healthy!"
        break
    fi
    echo "⏳ Waiting for services... ($i/30)"
    sleep 10
done

# Run comprehensive tests
echo "5. Running production tests..."
./scripts/comprehensive-test.sh

echo "====================================="
echo "🎉 Production deployment completed!"
echo "Frontend: http://localhost:3000"
echo "API Gateway: http://localhost"
echo "Health Dashboard: http://localhost:8080/health"