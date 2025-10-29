import React from 'react';
import CartItem from './CartItem';
import CartSummary from './CartSummary';

const CartPanel = ({ cart, cartSummary, onRemoveFromCart }) => (
  <div className="glass rounded-xl p-6 h-fit card-hover">
    <h3 className="text-lg font-semibold text-primary mb-6 text-center">
      Cart ({cartSummary.itemCount})
    </h3>
    {cart.length === 0 ? (
      <div className="text-center text-gray-500 italic py-8 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200">
        Your cart is empty
      </div>
    ) : (
      <>
        <div className="space-y-3 mb-6">
          {cart.map(item => (
            <CartItem key={item.id} item={item} onRemove={onRemoveFromCart} />
          ))}
        </div>
        <CartSummary cartSummary={cartSummary} />
      </>
    )}
  </div>
);

export default CartPanel;