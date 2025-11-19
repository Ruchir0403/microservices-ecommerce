const express = require('express');
const axios = require('axios');

const app = express();

const services = [
  { name: 'auth', url: 'http://auth-service:3001/health' },
  { name: 'order', url: 'http://order-service:3002/api/orders/health' },
  { name: 'product', url: 'http://product-service:3003/health' },
  { name: 'notification', url: 'http://notification-service:3004/health' },
  { name: 'email', url: 'http://email-service:3005/health' },
  { name: 'api-gateway', url: 'http://api-gateway/health' },
  { name: 'frontend', url: 'http://frontend/' }
];

// Metrics storage
const serviceMetrics = {
  totalRequests: 0,
  successfulRequests: 0,
  failedRequests: 0,
  lastCheck: new Date().toISOString()
};

app.get('/health', async (req, res) => {
  const healthStatus = {};
  let allUp = true;
  
  serviceMetrics.totalRequests++;

  for (const service of services) {
    try {
      const response = await axios.get(service.url, { timeout: 5000 });
      healthStatus[service.name] = { 
        status: 'UP', 
        data: response.data,
        responseTime: response.duration
      };
      serviceMetrics.successfulRequests++;
    } catch (error) {
      healthStatus[service.name] = { 
        status: 'DOWN', 
        error: error.message,
        code: error.code
      };
      allUp = false;
      serviceMetrics.failedRequests++;
    }
  }

  serviceMetrics.lastCheck = new Date().toISOString();
  
  res.status(allUp ? 200 : 503).json({
    status: allUp ? 'HEALTHY' : 'UNHEALTHY',
    timestamp: new Date().toISOString(),
    services: healthStatus,
    metrics: serviceMetrics
  });
});

app.get('/metrics', (req, res) => {
  res.json({
    total_checks: serviceMetrics.totalRequests,
    successful_checks: serviceMetrics.successfulRequests,
    failed_checks: serviceMetrics.failedRequests,
    uptime: process.uptime(),
    last_check: serviceMetrics.lastCheck
  });
});

app.listen(8080, () => {
  console.log('Health aggregator running on port 8080');
  console.log('Health endpoint: http://localhost:8080/health');
  console.log('Metrics endpoint: http://localhost:8080/metrics');
});