import React, { useState, useMemo } from 'react';
import { useProducts } from './hooks/useProducts';
import { useCart } from './hooks/useCart';
import FilterPanel from './components/FilterPanel';
import ProductGrid from './components/ProductGrid';
import CartPanel from './components/CartPanel';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';

function App() {
  const { products, loading, error } = useProducts();
  const { cart, addToCart, removeFromCart, cartSummary } = useCart();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(() => 
    ['All', ...new Set(products.map(product => product.category))], [products]
  );

  const filteredProducts = useMemo(() => 
    selectedCategory === 'All' ? products : products.filter(product => product.category === selectedCategory),
    [products, selectedCategory]
  );

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage error={error} />;

  return (
    <div className="min-h-screen p-6 max-w-8xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <FilterPanel 
          categories={categories} 
          selectedCategory={selectedCategory} 
          onCategoryChange={setSelectedCategory} 
        />
        <div className="lg:col-span-2">
          <ProductGrid products={filteredProducts} onAddToCart={addToCart} />
        </div>
        <CartPanel 
          cart={cart} 
          cartSummary={cartSummary} 
          onRemoveFromCart={removeFromCart} 
        />
      </div>
    </div>
  );
}

export default App;