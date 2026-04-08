// src/components/ProductList.jsx
import React from 'react';
import { ShoppingCart } from 'lucide-react';

const ProductList = ({ products, onAddToCart }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in-up">
      {products.length === 0 ? (
        <div className="col-span-full py-12 text-center text-gray-500">
          No products found.
        </div>
      ) : (
        products.map((product) => (
          <div key={product.id} className="card p-4 hover:scale-[1.02] transform transition-all flex flex-col h-full bg-[var(--bg-card)]">
            <div className="h-40 w-full mb-4 rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
              {product.image ? (
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
              ) : (
                <span className="text-4xl">🏗️</span>
              )}
            </div>
            <div className="flex-1">
              <h3 className="section-title mb-1 line-clamp-1">{product.name}</h3>
              <p className="text-sm text-[var(--text-secondary)] mb-3 line-clamp-2">
                {product.category_name || 'General Construction'}
              </p>
              <div className="flex items-center justify-between mt-auto">
                <span className="text-xl font-black text-brand-yellow">
                  ₹{Number(product.price).toLocaleString()}
                </span>
                <button 
                  onClick={() => onAddToCart(product)}
                  className="p-2.5 bg-brand-yellow text-brand-black rounded-xl hover:bg-brand-orange transition-all active:scale-90 shadow-sm"
                  title="Add to Bill"
                >
                  <ShoppingCart size={20} />
                </button>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default ProductList;
