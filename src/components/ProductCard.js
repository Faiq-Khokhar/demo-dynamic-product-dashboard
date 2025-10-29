import React from 'react';
import { formatCurrency } from '../utils';

const ProductCard = React.memo(({ product, onAddToCart }) => (
  <div 
    className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer hover:-translate-y-1 border border-gray-100"
    onClick={() => onAddToCart(product)} 
    role="button" 
    tabIndex={0}
  >
    <img 
      src={product.image} 
      alt={product.name} 
      loading="lazy" 
      className="w-full h-40 object-cover rounded-lg mb-4"
    />
    <h4 className="font-semibold text-gray-800 mb-2">{product.name}</h4>
    <div className="text-xs text-gray-500 uppercase tracking-wide mb-3">{product.category}</div>
    <div className="text-xl font-bold text-primary">{formatCurrency(product.price)}</div>
  </div>
));

export default ProductCard;