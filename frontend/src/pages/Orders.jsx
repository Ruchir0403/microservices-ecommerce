import React from 'react';
import { useQuery } from 'react-query';
import { orderService } from '../services/api';
import { useAuth } from '../context/AuthContext';

const Orders = () => {
  const { user } = useAuth();

  const { data: orders, isLoading, error } = useQuery(
    ['orders', user?.id],
    () => orderService.getUserOrders(user?.id),
    {
      enabled: !!user?.id,
      staleTime: 2 * 60 * 1000, // 2 minutes
    }
  );

  if (!user) {
    return (
      <div style={{ textAlign: 'center', padding: '2rem' }}>
        <h2>Please login to view your orders</h2>
      </div>
    );
  }

  const getStatusColor = (status) => {
    const colors = {
      PENDING: '#f39c12',
      CONFIRMED: '#3498db',
      SHIPPED: '#9b59b6',
      DELIVERED: '#27ae60',
      CANCELLED: '#e74c3c'
    };
    return colors[status] || '#95a5a6';
  };

  if (isLoading) return <div style={{ textAlign: 'center', padding: '2rem' }}>Loading orders...</div>;
  if (error) return <div style={{ textAlign: 'center', padding: '2rem', color: 'red' }}>Error loading orders: {error.message}</div>;

  return (
    <div>
      <h1>My Orders</h1>
      
      {!orders || orders.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem', color: '#666' }}>
          <h3>No orders yet</h3>
          <p>Start shopping to see your orders here!</p>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div key={order.id} className="order-card">
              <div className="order-header">
                <div>
                  <h3>Order #{order.id}</h3>
                  <p style={{ color: '#666', fontSize: '0.9rem' }}>
                    {new Date(order.createdAt).toLocaleDateString()} • ${order.totalAmount}
                  </p>
                </div>
                <span 
                  className="order-status"
                  style={{ backgroundColor: getStatusColor(order.status) }}
                >
                  {order.status}
                </span>
              </div>
              
              <div className="order-items">
                <h4>Items:</h4>
                {order.items?.map((item, index) => (
                  <div key={index} style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    padding: '0.5rem 0',
                    borderBottom: '1px solid #ecf0f1'
                  }}>
                    <span>{item.productName}</span>
                    <span>Qty: {item.quantity} × ${item.price}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;