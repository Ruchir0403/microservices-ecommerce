const express = require('express');
const nodemailer = require('nodemailer');
const eventEmitter = require('../../shared/events/eventEmitter');
const {
  USER_REGISTERED,
  ORDER_CREATED,
  ORDER_UPDATED
} = require('../../shared/events/eventTypes');

const app = express();
app.use(express.json());

// Email transporter (using Gmail as example)
const transporter = nodemailer.createTransporter({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// Email templates
const emailTemplates = {
  welcome: (user) => ({
    subject: 'Welcome to Our E-Commerce Platform!',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #333;">Welcome, ${user.name}!</h2>
        <p>Thank you for registering with our e-commerce platform.</p>
        <p>We're excited to have you on board!</p>
        <div style="background-color: #f5f5f5; padding: 15px; border-radius: 5px; margin: 20px 0;">
          <p><strong>Your account details:</strong></p>
          <p>Email: ${user.email}</p>
          <p>Name: ${user.name}</p>
        </div>
        <p>Start shopping now and enjoy exclusive deals!</p>
        <hr>
        <p style="color: #666; font-size: 12px;">
          This is an automated message, please do not reply.
        </p>
      </div>
    `
  }),

  orderConfirmation: (order) => ({
    subject: `Order Confirmation - #${order.id}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #333;">Order Confirmed!</h2>
        <p>Thank you for your order. Here are your order details:</p>
        
        <div style="background-color: #f9f9f9; padding: 15px; border-radius: 5px; margin: 20px 0;">
          <h3>Order #${order.id}</h3>
          <p><strong>Status:</strong> ${order.status}</p>
          <p><strong>Total Amount:</strong> $${order.totalAmount}</p>
          <p><strong>Order Date:</strong> ${new Date(order.createdAt).toLocaleDateString()}</p>
        </div>

        <h3>Order Items:</h3>
        <table style="width: 100%; border-collapse: collapse;">
          <thead>
            <tr style="background-color: #f5f5f5;">
              <th style="padding: 10px; text-align: left; border-bottom: 1px solid #ddd;">Product</th>
              <th style="padding: 10px; text-align: left; border-bottom: 1px solid #ddd;">Quantity</th>
              <th style="padding: 10px; text-align: left; border-bottom: 1px solid #ddd;">Price</th>
            </tr>
          </thead>
          <tbody>
            ${order.items.map(item => `
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #ddd;">${item.productName}</td>
                <td style="padding: 10px; border-bottom: 1px solid #ddd;">${item.quantity}</td>
                <td style="padding: 10px; border-bottom: 1px solid #ddd;">$${item.price}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>

        <p>We'll notify you when your order ships.</p>
        <hr>
        <p style="color: #666; font-size: 12px;">
          This is an automated message, please do not reply.
        </p>
      </div>
    `
  }),

  orderStatusUpdate: (order) => ({
    subject: `Order Update - #${order.id}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #333;">Order Status Updated</h2>
        <p>Your order status has been updated:</p>
        
        <div style="background-color: #f9f9f9; padding: 15px; border-radius: 5px; margin: 20px 0;">
          <h3>Order #${order.id}</h3>
          <p><strong>New Status:</strong> ${order.status}</p>
          <p><strong>Total Amount:</strong> $${order.totalAmount}</p>
        </div>

        <p>Thank you for shopping with us!</p>
        <hr>
        <p style="color: #666; font-size: 12px;">
          This is an automated message, please do not reply.
        </p>
      </div>
    `
  })
};

// Event handlers
const eventHandlers = {
  [USER_REGISTERED]: async (data) => {
    try {
      const template = emailTemplates.welcome(data);
      await sendEmail(data.email, template.subject, template.html);
      console.log(`Welcome email sent to: ${data.email}`);
    } catch (error) {
      console.error('Failed to send welcome email:', error);
    }
  },

  [ORDER_CREATED]: async (data) => {
    try {
      const template = emailTemplates.orderConfirmation(data);
      // In real scenario, you'd get user email from user service
      const userEmail = 'user@example.com'; // Placeholder
      await sendEmail(userEmail, template.subject, template.html);
      console.log(`Order confirmation sent for order: ${data.id}`);
    } catch (error) {
      console.error('Failed to send order confirmation:', error);
    }
  },

  [ORDER_UPDATED]: async (data) => {
    try {
      const template = emailTemplates.orderStatusUpdate(data);
      const userEmail = 'user@example.com'; // Placeholder
      await sendEmail(userEmail, template.subject, template.html);
      console.log(`Order status update sent for order: ${data.id}`);
    } catch (error) {
      console.error('Failed to send order status update:', error);
    }
  }
};

// Send email function
async function sendEmail(to, subject, html) {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to,
    subject,
    html
  };

  // In development, log instead of actually sending
  if (process.env.NODE_ENV === 'development') {
    console.log('=== EMAIL (Development Mode) ===');
    console.log('To:', to);
    console.log('Subject:', subject);
    console.log('HTML:', html);
    console.log('==============================');
    return;
  }

  await transporter.sendMail(mailOptions);
}

// Subscribe to events
eventEmitter.subscribe(async (event) => {
  const handler = eventHandlers[event.type];
  if (handler) {
    try {
      await handler(event.data);
    } catch (error) {
      console.error(`Error in email service for event ${event.type}:`, error);
    }
  }
});

// API endpoints for manual email sending
app.post('/send-email', async (req, res) => {
  try {
    const { to, subject, html } = req.body;
    await sendEmail(to, subject, html);
    res.json({ message: 'Email sent successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    service: 'email-service',
    environment: process.env.NODE_ENV || 'development'
  });
});

const PORT = process.env.PORT || 3005;
app.listen(PORT, () => {
  console.log(`Email service running on port ${PORT}`);
  console.log('Listening for email events...');
});