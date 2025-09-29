import React from 'react';
import { Product } from '../types';
import { ShoppingCart, Star } from 'lucide-react';

interface FeaturedProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onProductClick: (product: Product) => void;
}

const FeaturedProductCard: React.FC<FeaturedProductCardProps> = ({ 
  product, 
  onAddToCart,
  onProductClick
}) => {
  return (
    <div className="relative group overflow-hidden rounded-lg shadow-lg transition-all duration-300 hover:shadow-xl">
      <div 
        className="h-64 overflow-hidden cursor-pointer"
        onClick={() => onProductClick(product)}
      >
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
        <div className="flex items-center mb-1">
          {product.rating && (
            <div className="flex items-center mr-2">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span className="ml-1 text-sm font-medium">{product.rating}</span>
            </div>
          )}
          <span className="text-sm bg-indigo-600 px-2 py-0.5 rounded-full">{product.category}</span>
        </div>
        <h3 
          className="text-xl font-bold mb-1 cursor-pointer"
          onClick={() => onProductClick(product)}
        >
          {product.name}
        </h3>
        <div className="flex justify-between items-center">
          <span className="text-lg font-bold">${product.price.toFixed(2)}</span>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(product);
            }}
            className="p-2 bg-white text-indigo-600 rounded-full hover:bg-indigo-100 transition-colors"
            aria-label="Add to cart"
          >
            <ShoppingCart className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default FeaturedProductCard;