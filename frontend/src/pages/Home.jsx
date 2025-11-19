import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div style={{ textAlign: 'center', padding: '2rem' }}>
      <h1>Welcome to Our E-Commerce Platform</h1>
      <p style={{ fontSize: '1.2rem', margin: '2rem 0', color: '#666' }}>
        Built with Microservices Architecture & Event-Driven Design
      </p>
      
      <div style={{ margin: '3rem 0' }}>
        {isAuthenticated ? (
          <div>
            <h2>Ready to shop?</h2>
            <Link to="/products" className="submit-btn" style={{ display: 'inline-block', width: 'auto', padding: '1rem 2rem' }}>
              Browse Products
            </Link>
          </div>
        ) : (
          <div>
            <h2>Get started today!</h2>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '1rem' }}>
              <Link to="/register" className="submit-btn" style={{ display: 'inline-block', width: 'auto', padding: '1rem 2rem' }}>
                Create Account
              </Link>
              <Link to="/login" className="submit-btn" style={{ 
                display: 'inline-block', 
                width: 'auto', 
                padding: '1rem 2rem',
                backgroundColor: '#3498db'
              }}>
                Login
              </Link>
            </div>
          </div>
        )}
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
        gap: '2rem', 
        marginTop: '3rem',
        textAlign: 'left'
      }}>
        <div style={{ padding: '1.5rem', background: 'white', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
          <h3>🚀 Microservices</h3>
          <p>Built with independent services for auth, orders, products, and notifications</p>
        </div>
        <div style={{ padding: '1.5rem', background: 'white', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
          <h3>⚡ Event-Driven</h3>
          <p>Real-time communication between services using Redis pub/sub</p>
        </div>
        <div style={{ padding: '1.5rem', background: 'white', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
          <h3>🐳 Dockerized</h3>
          <p>Full containerization with Docker and Docker Compose</p>
        </div>
      </div>
    </div>
  );
};

export default Home;