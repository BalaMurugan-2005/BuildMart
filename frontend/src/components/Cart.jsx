// src/components/Cart.jsx
import React from 'react';
import { Trash2, Plus, Minus, FileText } from 'lucide-react';

const Cart = ({ cartItems, onUpdateQuantity, onRemove, onGenerateBill }) => {
  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const gst = subtotal * 0.18; // 18% GST example
  const total = subtotal + gst;

  return (
    <div className="card h-full flex flex-col p-6 animate-slide-in bg-[var(--bg-card)]">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 bg-brand-yellow/10 text-brand-yellow rounded-xl shadow-inner">
          <FileText size={24} />
        </div>
        <div>
          <h2 className="section-title">Current Bill</h2>
          <p className="text-xs text-[var(--text-secondary)]">Manage items in current transaction</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-hide mb-6 space-y-4 pr-2">
        {cartItems.length === 0 ? (
          <div className="text-center py-12 flex flex-col items-center">
            <div className="w-16 h-16 bg-gray-50 dark:bg-gray-800/50 rounded-full flex items-center justify-center mb-3">
              🛒
            </div>
            <p className="text-sm text-[var(--text-secondary)]">Your selection is empty.</p>
          </div>
        ) : (
          cartItems.map((item) => (
            <div key={item.id} className="flex gap-4 p-3 rounded-2xl border border-[var(--border-color)] group hover:border-brand-yellow/30 transition-all">
              <div className="w-14 h-14 bg-gray-50 dark:bg-gray-800 rounded-xl flex items-center justify-center shrink-0">
                <span className="text-2xl">🧱</span>
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-bold truncate pr-6">{item.name}</h4>
                <p className="text-xs font-medium text-brand-yellow">₹{item.price.toLocaleString()}</p>
                <div className="flex items-center gap-3 mt-2">
                  <div className="flex items-center border border-[var(--border-color)] rounded-lg px-2 py-1 bg-[var(--bg-primary)]">
                    <button onClick={() => onUpdateQuantity(item.id, item.quantity - 1)} className="p-1 text-[var(--text-secondary)] hover:text-brand-yellow"><Minus size={14} /></button>
                    <span className="w-8 text-center text-xs font-black">{item.quantity}</span>
                    <button onClick={() => onUpdateQuantity(item.id, item.quantity + 1)} className="p-1 text-[var(--text-secondary)] hover:text-brand-yellow"><Plus size={14} /></button>
                  </div>
                  <button onClick={() => onRemove(item.id)} className="text-red-400 hover:text-red-600 transition-colors p-1.5 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg"><Trash2 size={16} /></button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="space-y-3 pt-6 border-t border-[var(--border-color)] border-dashed">
        <div className="flex justify-between text-sm">
          <span className="text-[var(--text-secondary)]">Subtotal</span>
          <span className="font-semibold">₹{subtotal.toLocaleString()}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-[var(--text-secondary)]">GST (18%)</span>
          <span className="font-semibold">₹{gst.toLocaleString()}</span>
        </div>
        <div className="flex justify-between text-xl font-black mt-2 pt-3 border-t border-[var(--border-color)]">
          <span className="text-brand-yellow">Total</span>
          <span className="text-brand-yellow">₹{total.toLocaleString()}</span>
        </div>
        
        <button 
          onClick={onGenerateBill}
          disabled={cartItems.length === 0}
          className={`w-full ${cartItems.length === 0 ? 'bg-gray-400 cursor-not-allowed' : 'btn-primary'} mt-4 py-4 rounded-2xl flex items-center justify-center gap-3 shadow-lg shadow-brand-yellow/20`}
        >
          <FileText size={20} />
          Generate Bill
        </button>
      </div>
    </div>
  );
};

export default Cart;
