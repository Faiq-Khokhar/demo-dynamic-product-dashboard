import React from 'react';
import { formatCurrency } from '../utils';
import { DISCOUNT_RATE } from '../constants';

const CartSummary = ({ cartSummary }) => (
  <div className="bg-primary/5 rounded-lg p-4 border border-primary/10">
    <div className="flex justify-between mb-2">
      <span>Subtotal:</span>
      <span>{formatCurrency(cartSummary.subtotal)}</span>
    </div>
    {cartSummary.hasDiscount && (
      <div className="flex justify-between mb-2">
        <span className="flex items-center">
          Discount ({Math.round(DISCOUNT_RATE * 100)}%):
          <span className="ml-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full animate-pulse">
            AUTO
          </span>
        </span>
        <span>-{formatCurrency(cartSummary.discount)}</span>
      </div>
    )}
    <div className="flex justify-between pt-3 border-t border-primary/20 font-bold text-lg text-primary">
      <span>Total:</span>
      <span>{formatCurrency(cartSummary.total)}</span>
    </div>
  </div>
);

export default CartSummary;