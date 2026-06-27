import React from 'react';
import { useProducts } from '../hooks/useProducts';

export type Product = {
  id: number;
  name: string;
  price: number;
};

export const ProductList = () => {
  const { products, loading, error } = useProducts();

  if (loading) return <div>Loading products...</div>;
  if (error) return <div>Error loading products: {error.message}</div>;

  return (
    <div>
      <h2>Product List</h2>
      <ul>
        {products.map((product: Product) => (
          <li key={product.id}>
            {product.name} - ${product.price.toFixed(2)}
          </li>
        ))}
      </ul>
    </div>
  );
};