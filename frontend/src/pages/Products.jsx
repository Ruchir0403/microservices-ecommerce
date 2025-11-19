import React from 'react';
import ProductList from '../components/ProductList';
import { useAuth } from '../context/AuthContext';
import { useQuery } from 'react-query';
import { productService } from '../services/api';

const Products = () => {
  const { isAuthenticated } = useAuth();
  
  const { data: products, isLoading, error } = useQuery(
    'products',
    productService.getProducts,
    {
      staleTime: 5 * 60 * 1000, // 5 minutes
    }
  );

  if (!isAuthenticated) {
    return (
      <div style={{ textAlign: 'center', padding: '2rem' }}>
        <h2>Please login to view products</h2>
        <p>You need to be logged in to browse and purchase products.</p>
      </div>
    );
  }

  return (
    <div>
      <h1>Our Products</h1>
      <p style={{ color: '#666', marginBottom: '2rem' }}>
        Discover our amazing collection of products
      </p>
      
      {isLoading && <div style={{ textAlign: 'center', padding: '2rem' }}>Loading products...</div>}
      {error && <div style={{ textAlign: 'center', padding: '2rem', color: 'red' }}>Error loading products: {error.message}</div>}
      
      <ProductList />
    </div>
  );
};

export default Products;