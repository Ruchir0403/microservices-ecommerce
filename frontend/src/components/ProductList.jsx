import React from 'react';
import { useQuery, useMutation, useQueryClient } from 'react-query';
import { productService, orderService } from '../services/api';
import { useAuth } from '../context/AuthContext';

const ProductList = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const { data: products, isLoading, error } = useQuery(
    'products',
    productService.getProducts
  );

  const createOrderMutation = useMutation(orderService.createOrder, {
    onSuccess: () => {
      queryClient.invalidateQueries('orders');
      alert('Order created successfully!');
    },
    onError: (error) => {
      alert('Failed to create order: ' + error.message);
    }
  });

  const handleAddToCart = (product) => {
    if (!user) {
      alert('Please login to add items to cart');
      return;
    }

    const orderData = {
      userId: user.id,
      items: [{
        productId: product.id,
        productName: product.name,
        quantity: 1,
        price: product.price
      }],
      totalAmount: product.price
    };

    createOrderMutation.mutate(orderData);
  };

  if (isLoading) return <div>Loading products...</div>;
  if (error) return <div>Error loading products: {error.message}</div>;

  return (
    <div className="product-grid">
      {products?.map(product => (
        <div key={product.id} className="product-card">
          <h3>{product.name}</h3>
          <p>{product.description}</p>
          <div className="product-price">${product.price}</div>
          <div className="product-stock">Stock: {product.stock}</div>
          <button 
            onClick={() => handleAddToCart(product)}
            disabled={product.stock === 0}
            className="add-to-cart-btn"
          >
            {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
          </button>
        </div>
      ))}
    </div>
  );
};

export default ProductList;