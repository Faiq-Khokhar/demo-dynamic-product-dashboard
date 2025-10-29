import React from 'react';
import { formatCurrency } from '../utils';

const CartItem = React.memo(({ item, onRemove }) => (
  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200">
    <div className="flex-1">
      <div className="font-medium text-gray-800">{item.name}</div>
      <div className="text-sm text-gray-500">{formatCurrency(item.price)} each</div>
    </div>
    <div className="mx-3 font-semibold text-gray-700">×{item.quantity}</div>
    <button 
      className="btn-danger text-xs"
      onClick={() => onRemove(item.id)} 
      aria-label={`Remove ${item.name}`}
    >
      Remove
    </button>
  </div>
));

export default CartItem;