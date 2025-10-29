import React from 'react';
import ProductCard from './ProductCard';

const ProductGrid = ({ products, onAddToCart }) => (
  <div className="glass rounded-xl p-6">
    <h2 className="text-2xl font-bold text-primary mb-8 text-center">Products</h2>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      {products.map(product => (
        <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
      ))}
    </div>
  </div>
);

export default ProductGrid;