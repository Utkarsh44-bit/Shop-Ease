import React, { useState, useEffect } from 'react';
import { products } from './data/products';
import { Product } from './types';
import { CartProvider, useCart } from './context/CartContext';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import ProductDetail from './components/ProductDetail';
import Cart from './components/Cart';
import FeaturedProductCard from './components/FeaturedProductCard';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const HomePage: React.FC = () => {
  const { addToCart } = useCart();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentFeaturedIndex, setCurrentFeaturedIndex] = useState(0);

  // Get featured products sorted by rating
  const featuredProducts = products
    .filter(product => product.featured)
    .sort((a, b) => (b.rating || 0) - (a.rating || 0));

  // Auto-rotate featured products
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentFeaturedIndex(prevIndex => 
        prevIndex === featuredProducts.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);
    
    return () => clearInterval(interval);
  }, [featuredProducts.length]);

  const handlePrevFeatured = () => {
    setCurrentFeaturedIndex(prevIndex => 
      prevIndex === 0 ? featuredProducts.length - 1 : prevIndex - 1
    );
  };

  const handleNextFeatured = () => {
    setCurrentFeaturedIndex(prevIndex => 
      prevIndex === featuredProducts.length - 1 ? 0 : prevIndex + 1
    );
  };

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory ? product.category === selectedCategory : true;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
  };

  const handleCloseProductDetail = () => {
    setSelectedProduct(null);
  };

  const handleCartClick = () => {
    setIsCartOpen(true);
  };

  const handleCloseCart = () => {
    setIsCartOpen(false);
  };

  const handleCategorySelect = (category: string | null) => {
    setSelectedCategory(category);
  };

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar 
        onCartClick={handleCartClick} 
        onCategorySelect={handleCategorySelect}
        onSearchChange={handleSearchChange}
      />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Featured Product Section */}
        {featuredProducts.length > 0 && (
          <section className="mb-12">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Best Products</h2>
              <div className="flex space-x-2">
                <button 
                  onClick={handlePrevFeatured}
                  className="p-2 rounded-full bg-white shadow-md hover:bg-gray-100"
                  aria-label="Previous product"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button 
                  onClick={handleNextFeatured}
                  className="p-2 rounded-full bg-white shadow-md hover:bg-gray-100"
                  aria-label="Next product"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
            
            <div className="relative overflow-hidden">
              <div 
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentFeaturedIndex * 100}%)` }}
              >
                {featuredProducts.map((product) => (
                  <div key={product.id} className="w-full flex-shrink-0">
                    <FeaturedProductCard
                      product={product}
                      onAddToCart={addToCart}
                      onProductClick={handleProductClick}
                    />
                  </div>
                ))}
              </div>
              
              <div className="flex justify-center mt-4">
                {featuredProducts.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentFeaturedIndex(index)}
                    className={`h-2 w-2 mx-1 rounded-full ${
                      currentFeaturedIndex === index ? 'bg-indigo-600' : 'bg-gray-300'
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </section>
        )}
        
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            {selectedCategory ? `${selectedCategory} Products` : 'All Products'}
          </h1>
          <p className="mt-2 text-gray-600">
            Discover our collection of high-quality products
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onAddToCart={addToCart}
              onProductClick={handleProductClick}
            />
          ))}
        </div>
        
        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <h2 className="text-xl font-medium text-gray-900">No products found</h2>
            <p className="mt-2 text-gray-600">
              Try changing your search or filter criteria
            </p>
          </div>
        )}
      </main>
      
      {selectedProduct && (
        <ProductDetail 
          product={selectedProduct} 
          onClose={handleCloseProductDetail}
          onAddToCart={addToCart}
        />
      )}
      
      <Cart 
        isOpen={isCartOpen} 
        onClose={handleCloseCart}
      />
    </div>
  );
};

function App() {
  return (
    <CartProvider>
      <HomePage />
    </CartProvider>
  );
}

export default App;