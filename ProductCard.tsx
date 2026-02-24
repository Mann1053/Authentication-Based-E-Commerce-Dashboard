import React from 'react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToasts } from '../context/ToastContext';
import { ShoppingCart, Star, Heart } from 'lucide-react';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { addToast } = useToasts();
  const isWishlisted = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product);
    addToast(`${product.title} added to cart`, 'success');
  };

  const handleToggleWishlist = () => {
    toggleWishlist(product);
    addToast(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist', 'info');
  };

  const isOnSale = product.id % 3 === 0;
  const originalPrice = product.price / 0.8;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      className="bg-white dark:bg-gray-900 rounded-[2rem] border border-gray-100 dark:border-gray-800 overflow-hidden hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-500 group flex flex-col h-full"
    >
      <div className="relative aspect-square p-8 bg-gray-50 dark:bg-gray-800/50 flex items-center justify-center overflow-hidden">
        <img 
          src={product.image} 
          alt={product.title}
          className="max-h-full max-w-full object-contain group-hover:scale-110 transition-transform duration-700 ease-out"
          referrerPolicy="no-referrer"
        />
        
        {isOnSale && (
          <div className="absolute top-4 left-4 bg-gradient-to-r from-rose-500 to-pink-500 text-white text-[10px] font-black px-2.5 py-1.5 rounded-xl shadow-lg shadow-rose-500/20 uppercase tracking-widest z-10">
            Sale -20%
          </div>
        )}

        <div className="absolute top-4 right-4 flex items-center gap-2 z-10">
          <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-md px-3 py-1.5 rounded-xl text-[10px] font-black text-gray-900 dark:text-white flex items-center shadow-xl border border-white/20 dark:border-white/5">
            <Star className="w-3.5 h-3.5 text-amber-400 mr-1.5 fill-amber-400" />
            {product.rating.rate}
            <span className="text-gray-400 dark:text-gray-500 ml-1 font-bold">({product.rating.count})</span>
          </div>
          <button 
            onClick={handleToggleWishlist}
            className={`p-2 rounded-xl backdrop-blur-md transition-all shadow-xl border border-white/20 dark:border-white/5 flex items-center justify-center ${
              isWishlisted 
                ? 'bg-rose-500 text-white border-rose-400' 
                : 'bg-white/90 dark:bg-gray-900/90 text-gray-400 hover:text-rose-500'
            }`}
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
          </button>
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-grow transition-colors">
        <div className="flex-grow">
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2 py-0.5 bg-indigo-50 dark:bg-indigo-900/30 text-[10px] font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-widest rounded-md">
              {product.category}
            </span>
          </div>
          <h3 className="text-base font-bold text-gray-900 dark:text-white line-clamp-2 leading-snug group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
            {product.title}
          </h3>
        </div>
        
        <div className="mt-6 flex items-center justify-between">
          <div className="flex flex-col">
            {isOnSale && (
              <span className="text-[10px] text-gray-400 dark:text-gray-500 line-through font-bold mb-0.5">
                ${originalPrice.toFixed(2)}
              </span>
            )}
            <span className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">
              ${product.price.toFixed(2)}
            </span>
          </div>
          <button 
            onClick={handleAddToCart}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-2xl transition-all active:scale-90 shadow-xl shadow-indigo-200 dark:shadow-none group/btn relative overflow-hidden"
          >
            <ShoppingCart className="w-5 h-5 relative z-10" />
            <span className="text-sm font-bold relative z-10">Add to Cart</span>
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};
