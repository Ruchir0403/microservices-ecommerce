# 🚀 Microservices E-Commerce Platform

A full-stack, event-driven microservices e-commerce platform built with modern technologies. Features containerized services, real-time communication, and production-ready architecture.

## 📋 Table of Contents
- [Architecture Overview](#architecture-overview)
- [Tech Stack](#tech-stack)
- [Features](#features)
- [Quick Start](#quick-start)
- [API Documentation](#api-documentation)
- [Monitoring & Logging](#monitoring--logging)
- [Development](#development)
- [Deployment](#deployment)
- [Project Structure](#project-structure)

## 🏗️ Architecture Overview

```
Frontend (React) → API Gateway (Nginx) → 
    ↓
[ Auth Service (Node.js) ]       [ Order Service (Java/Spring) ]       [ Product Service (Python/FastAPI) ]
    ↓                                   ↓                                   ↓
[ PostgreSQL ]                   [ MongoDB ]                         [ PostgreSQL ]
    ↓                                   ↓                                   ↓
[ Redis (Events) ] ←---→ [ Notification Service (Node.js) ] ←---→ [ Email Service (Node.js) ]
```

## 🛠️ Tech Stack

### Backend Services
- **Auth Service**: Node.js + Express + PostgreSQL + JWT
- **Order Service**: Java + Spring Boot + MongoDB
- **Product Service**: Python + FastAPI + PostgreSQL
- **Notification Service**: Node.js + Redis
- **Email Service**: Node.js + Nodemailer

### Infrastructure
- **Containerization**: Docker + Docker Compose
- **API Gateway**: Nginx
- **Event Bus**: Redis Pub/Sub
- **Frontend**: React + Vite
- **Monitoring**: Prometheus + Grafana + Loki

## ✨ Features

### Core Features
- ✅ User authentication & authorization
- ✅ Product catalog management
- ✅ Order processing system
- ✅ Real-time notifications
- ✅ Email service integration
- ✅ Event-driven architecture

### Advanced Features
- 🔒 JWT-based authentication
- 📊 Health monitoring & metrics
- 🐳 Full containerization
- 🔄 Event-driven communication
- 📈 Performance monitoring
- 🎯 Load balancing
- 🔍 Centralized logging

## 🚀 Quick Start

### Prerequisites
- Docker & Docker Compose
- Git
- 4GB+ RAM available

### Installation & Deployment

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd microservices-ecommerce
```

2. **Make scripts executable**
```bash
chmod +x scripts/*.sh
```

3. **Deploy the entire platform**
```bash
./scripts/deploy.sh
```

4. **Or deploy manually**
```bash
# Build and start all services
docker-compose up -d --build

# Check status
docker-compose ps

# View logs
docker-compose logs -f
```

### Access Points
After deployment, access the platform at:

- **🌐 Frontend Application**: http://localhost:3000
- **🔗 API Gateway**: http://localhost
- **📊 Health Dashboard**: http://localhost:8080/health
- **📈 Prometheus Metrics**: http://localhost:9090
- **📉 Grafana Dashboard**: http://localhost:4000
- **📝 Loki Logs**: http://localhost:3100

**Grafana Credentials**: `admin` / `admin`

## 🧪 Testing the Platform

### Run Comprehensive Tests
```bash
./scripts/comprehensive-test.sh
```

### Manual Testing

1. **Register a new user**
```bash
curl -X POST http://localhost/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "name": "Test User"
  }'
```

2. **Login and get token**
```bash
curl -X POST http://localhost/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

3. **Browse products**
```bash
curl http://localhost/api/products
```

4. **Create an order**
```bash
curl -X POST http://localhost/api/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <your-jwt-token>" \
  -d '{
    "userId": "1",
    "items": [
      {
        "productId": "1",
        "productName": "Laptop",
        "quantity": 1,
        "price": 999.99
      }
    ],
    "totalAmount": 999.99
  }'
```

## 📚 API Documentation

### Authentication Endpoints
- `POST /auth/register` - User registration
- `POST /auth/login` - User login
- `GET /auth/verify` - Token verification

### Product Endpoints
- `GET /api/products` - List all products
- `GET /api/products/{id}` - Get product details
- `POST /api/products` - Create product (admin)
- `PUT /api/products/{id}/stock` - Update stock

### Order Endpoints
- `POST /api/orders` - Create order
- `GET /api/orders/user/{userId}` - Get user orders
- `GET /api/orders/{orderId}` - Get order details
- `PUT /api/orders/{orderId}/status` - Update order status

## 📊 Monitoring & Logging

### Health Monitoring
The platform includes comprehensive health checks:

```bash
# Check overall health
curl http://localhost:8080/health

# Check individual services
curl http://localhost:3001/health      # Auth Service
curl http://localhost:3002/api/orders/health  # Order Service
curl http://localhost:3003/health      # Product Service
```

### Metrics & Dashboards
- **Prometheus**: Collects metrics from all services
- **Grafana**: Visualizes metrics with pre-configured dashboards
- **Loki**: Aggregates logs from all containers

### Viewing Logs
```bash
# View all logs
docker-compose logs -f

# View specific service logs
docker-compose logs -f auth-service
docker-compose logs -f order-service

# View recent logs with timestamps
docker-compose logs --tail=100 --timestamps
```

## 🔧 Development

### Running in Development Mode

1. **Start only required services**
```bash
docker-compose up -d postgres mongodb redis
```

2. **Develop individual services**
```bash
# Auth Service
cd services/auth-service
npm install
npm run dev

# Product Service  
cd services/product-service
pip install -r requirements.txt
python main.py

# Frontend
cd frontend
npm install
npm run dev
```

### Building Individual Services
```bash
# Build specific service
docker-compose build auth-service

# Rebuild and restart
docker-compose up -d --build auth-service
```

### Database Management
```bash
# Access PostgreSQL
docker-compose exec postgres psql -U postgres -d auth_db

# Access MongoDB
docker-compose exec mongodb mongosh order_db

# View Redis data
docker-compose exec redis redis-cli
```

## 🗂️ Project Structure

```
microservices-ecommerce/
├── 📁 api-gateway/          # Nginx reverse proxy
├── 📁 frontend/             # React application
├── 📁 services/
│   ├── auth-service/        # Node.js + PostgreSQL
│   ├── order-service/       # Java + MongoDB  
│   ├── product-service/     # Python + PostgreSQL
│   ├── notification-service/# Node.js event consumer
│   └── email-service/       # Node.js email processor
├── 📁 shared/events/        # Event schemas and emitter
├── 📁 monitoring/           # Health checks and metrics
├── 📁 scripts/              # Deployment and test scripts
├── 📄 docker-compose.yml    # Main orchestration file
└── 📄 .env.example          # Environment template
```

## 🚢 Deployment

### Production Deployment
```bash
./scripts/deploy-production.sh
```

### Environment Variables
Copy and configure environment variables:
```bash
cp .env.example .env
# Edit .env with your production values
```

### Scaling Services
```bash
# Scale product service
docker-compose up -d --scale product-service=3

# Scale with load balancing
docker-compose up -d --scale auth-service=2 --scale product-service=3
```

## 🛠️ Maintenance

### Backup Databases
```bash
# PostgreSQL backup
docker-compose exec postgres pg_dump -U postgres auth_db > backup_auth.sql

# MongoDB backup
docker-compose exec mongodb mongodump --db order_db --out /backup/
```

### Update Services
```bash
# Pull latest changes and rebuild
git pull origin main
docker-compose down
docker-compose up -d --build
```

### Cleanup
```bash
# Stop and remove all containers
docker-compose down

# Remove volumes (warning: deletes data)
docker-compose down -v

# Remove unused images
docker image prune
```

## 🐛 Troubleshooting

### Common Issues

1. **Port already in use**
```bash
# Find process using port
lsof -i :3000
# Kill process or change ports in docker-compose.yml
```

2. **Service health check failures**
```bash
# Check service logs
docker-compose logs service-name

# Restart specific service
docker-compose restart service-name
```

3. **Database connection issues**
```bash
# Check database status
docker-compose exec postgres pg_isready

# Reset databases (warning: data loss)
docker-compose down -v
docker-compose up -d
```

### Debugging Commands
```bash
# Check container status
docker-compose ps

# View resource usage
docker stats

# Inspect container
docker-compose exec auth-service sh

# Check network connectivity
docker-compose exec auth-service ping order-service
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Microservices architecture patterns
- Event-driven design principles
- Docker and containerization best practices
- Modern full-stack development approaches

---

## 📞 Support

For support and questions:
- Create an issue in the GitHub repository
- Check the troubleshooting section above
- Review service-specific logs for detailed error information

---

**Happy Coding! 🚀**

Built with ❤️ using Microservices Architecture
