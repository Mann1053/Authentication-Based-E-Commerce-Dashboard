import React from 'react';
import { useCart } from '../context/CartContext';
import { useToasts } from '../context/ToastContext';
import { Trash2, Plus, Minus, ShoppingCart, ArrowLeft, CreditCard } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';

export const Cart: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, totalPrice, totalItems } = useCart();
  const { addToast } = useToasts();

  const handleRemove = (id: number, title: string) => {
    removeFromCart(id);
    addToast(`${title} removed from cart`, 'info');
  };

  const handleCheckout = () => {
    addToast('Checkout is not implemented in this demo', 'info');
  };

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-32 h-32 bg-indigo-50 dark:bg-indigo-900/20 rounded-full flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-8"
        >
          <ShoppingCart className="w-16 h-16" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h2 className="text-4xl font-black text-gray-900 dark:text-white tracking-tight mb-4">Your cart is empty</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-2 mb-10 max-w-md mx-auto text-lg">
            Explore our curated collection of premium products and find something special today.
          </p>
          <Link 
            to="/" 
            className="inline-flex items-center bg-indigo-600 text-white px-10 py-5 rounded-2xl font-black hover:bg-indigo-700 transition-all shadow-2xl shadow-indigo-200 dark:shadow-none active:scale-95 group"
          >
            <ArrowLeft className="w-6 h-6 mr-3 group-hover:-translate-x-1 transition-transform" />
            Explore Products
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-4xl font-black text-gray-900 dark:text-white tracking-tight mb-8">Shopping Cart</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-6">
          <AnimatePresence mode="popLayout">
            {cart.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="bg-white dark:bg-gray-900 p-6 rounded-3xl border border-gray-100 dark:border-gray-800 flex items-center gap-6 shadow-sm hover:shadow-md transition-all"
              >
                <div className="w-24 h-24 bg-gray-50 dark:bg-gray-800 rounded-2xl p-3 flex-shrink-0 flex items-center justify-center">
                  <img src={item.image} alt={item.title} className="max-h-full max-w-full object-contain" referrerPolicy="no-referrer" />
                </div>
                
                <div className="flex-grow min-w-0">
                  <h3 className="font-bold text-gray-900 dark:text-white truncate">{item.title}</h3>
                  <p className="text-indigo-600 dark:text-indigo-400 font-black mt-1">${item.price.toFixed(2)}</p>
                  
                  <div className="flex items-center mt-4 gap-4">
                    <div className="flex items-center bg-gray-50 dark:bg-gray-800 rounded-xl p-1 border border-gray-100 dark:border-gray-700">
                      <button 
                        onClick={() => updateQuantity(item.id, -1)}
                        className="p-1.5 hover:bg-white dark:hover:bg-gray-700 hover:shadow-sm rounded-lg transition-all text-gray-500"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-10 text-center font-bold text-gray-900 dark:text-white">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, 1)}
                        className="p-1.5 hover:bg-white dark:hover:bg-gray-700 hover:shadow-sm rounded-lg transition-all text-gray-500"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    
                    <button 
                      onClick={() => handleRemove(item.id, item.title)}
                      className="text-red-400 hover:text-red-600 p-2 transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
                
                <div className="hidden sm:block text-right">
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Subtotal</p>
                  <p className="text-xl font-black text-gray-900 dark:text-white">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="lg:sticky lg:top-24 h-fit">
          <div className="bg-gray-900 dark:bg-black text-white p-8 rounded-[2.5rem] shadow-2xl shadow-indigo-200 dark:shadow-none border border-white/5">
            <h2 className="text-2xl font-black mb-8">Order Summary</h2>
            
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-gray-400">
                <span>Items ({totalItems})</span>
                <span className="text-white font-bold">${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Shipping</span>
                <span className="text-emerald-400 font-bold uppercase text-xs tracking-widest">Free</span>
              </div>
              <div className="pt-4 border-t border-white/10 flex justify-between items-end">
                <span className="text-lg font-bold">Total</span>
                <span className="text-3xl font-black text-indigo-400">${totalPrice.toFixed(2)}</span>
              </div>
            </div>

            <button 
              onClick={handleCheckout}
              className="w-full bg-indigo-500 hover:bg-indigo-400 text-white font-black py-5 rounded-2xl transition-all flex items-center justify-center gap-3 shadow-xl shadow-indigo-900/20 active:scale-[0.98]"
            >
              <CreditCard className="w-6 h-6" />
              Checkout Now
            </button>
            
            <p className="text-center text-gray-500 text-xs mt-6">
              Secure payment powered by VividVault
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
