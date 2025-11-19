const express = require('express');
const eventEmitter = require('../../shared/events/eventEmitter');
const {
  USER_REGISTERED,
  ORDER_CREATED,
  ORDER_UPDATED
} = require('../../shared/events/eventTypes');

const app = express();
app.use(express.json());

// Event handlers
const eventHandlers = {
  [USER_REGISTERED]: async (data) => {
    console.log(`Sending welcome email to: ${data.email}`);
    // Simulate email sending
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log(`Welcome email sent to ${data.email}`);
  },
  
  [ORDER_CREATED]: async (data) => {
    console.log(`Sending order confirmation for order: ${data.id}`);
    // Send order confirmation
    await new Promise(resolve => setTimeout(resolve, 500));
    console.log(`Order confirmation sent for order ${data.id}`);
  },
  
  [ORDER_UPDATED]: async (data) => {
    console.log(`Sending order status update: ${data.id} - ${data.status}`);
    // Send status update
    await new Promise(resolve => setTimeout(resolve, 500));
    console.log(`Status update sent for order ${data.id}`);
  }
};

// Subscribe to events
eventEmitter.subscribe(async (event) => {
  const handler = eventHandlers[event.type];
  if (handler) {
    try {
      await handler(event.data);
      console.log(`Successfully processed event: ${event.type}`);
    } catch (error) {
      console.error(`Error processing event ${event.type}:`, error);
    }
  }
});

app.get('/health', (req, res) => {
  res.json({ status: 'OK', service: 'notification-service' });
});

const PORT = process.env.PORT || 3004;
app.listen(PORT, () => {
  console.log(`Notification service running on port ${PORT}`);
  console.log('Listening for events...');
});