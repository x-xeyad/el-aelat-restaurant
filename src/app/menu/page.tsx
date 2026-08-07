'use client';

import React, { useState } from 'react';
import { Search, ShoppingCart, Star } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import CartSidebar from '../../components/CartSidebar';
import { useDb } from '../../lib/dbProvider';
import { useCart } from '../../lib/cartProvider';
import { Product } from '../../types/restaurant';

export default function MenuPage() {
  const { products, categories } = useDb();
  const { addToCart } = useCart();
  
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedVariants, setSelectedVariants] = useState<{ [productId: string]: string }>({});

  const activeCategories = categories.filter(c => c.isActive);

  // Variant helper mapping
  const variantLabels: { [key: string]: string } = {
    M: 'وسط',
    L: 'كبير',
    S: 'سوبر',
    crepe: 'كريب',
    kaiser: 'كايزر',
    default: 'عادي'
  };

  const getVariantPrice = (product: Product, variant: string): number => {
    if (product.prices && (product.prices as any)[variant]) {
      return (product.prices as any)[variant];
    }
    return product.price;
  };

  const handleAddToCart = (product: Product) => {
    const hasVariants = product.prices && Object.keys(product.prices).filter(k => k !== 'default').length > 0;
    
    let variantName = 'default';
    if (hasVariants) {
      variantName = selectedVariants[product.id] || Object.keys(product.prices!).filter(k => k !== 'default')[0];
    }

    const price = getVariantPrice(product, variantName);
    const label = variantName !== 'default' ? `${variantLabels[variantName] || variantName}` : undefined;

    addToCart({
      id: product.id,
      name: product.name,
      price,
      image: product.image
    }, 1, label);
  };

  // Filter items
  const filteredProducts = products.filter(p => {
    if (p.isHidden) return false;
    
    const matchesCategory = activeCategory === 'all' || p.categoryId === activeCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <Navbar />

      <main className="flex-grow pt-32 pb-24 bg-brand-bg relative min-h-screen">
        {/* Decorative elements */}
        <div className="absolute top-10 left-0 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header Banner */}
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[10px] uppercase tracking-[0.2em] bg-brand-gold/15 text-brand-gold-dark px-3.5 py-1 rounded-full font-bold">
              قائمة الطعام
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-brand-dark tracking-tight mt-4 mb-3">
              منيو مطعم العائلات
            </h1>
            <p className="text-brand-dark/60 font-light text-sm">
              اختر وجبتك المفضلة من المنيو المتنوع، قم بإضافتها للسلة، واطلب مباشرة عبر واتساب بلمسة زر.
            </p>
          </div>

          {/* Search bar & Category filters panel */}
          <div className="space-y-6 mb-12">
            {/* Search */}
            <div className="max-w-md mx-auto relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ابحث عن طبقك المفضل... (شاورما، كبدة، فلافل...)"
                className="w-full pl-4 pr-10 py-3 bg-brand-card border border-brand-dark/10 rounded-2xl text-xs focus:outline-none focus:border-brand-gold shadow-sm"
              />
              <Search className="absolute right-3.5 top-3.5 text-brand-dark/40" size={16} />
            </div>

            {/* Category tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-3 snap-x justify-start md:justify-center scrollbar-thin">
              <button
                onClick={() => setActiveCategory('all')}
                className={`px-5 py-2 text-xs font-bold rounded-full transition-all duration-300 snap-center shrink-0 ${
                  activeCategory === 'all'
                    ? 'bg-brand-dark text-brand-bg shadow-sm'
                    : 'bg-brand-card text-brand-dark/70 hover:bg-brand-dark/5'
                }`}
              >
                الكل
              </button>
              {activeCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-5 py-2 text-xs font-bold rounded-full transition-all duration-300 snap-center shrink-0 ${
                    activeCategory === cat.id
                      ? 'bg-brand-dark text-brand-bg shadow-sm'
                      : 'bg-brand-card text-brand-dark/70 hover:bg-brand-dark/5'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Products Grid */}
          {filteredProducts.length === 0 ? (
            <div className="text-center py-24">
              <p className="text-brand-dark/50 font-light mb-2">عذراً، لم نجد أي مأكولات مطابقة لبحثك...</p>
              <button 
                onClick={() => { setSearchQuery(''); setActiveCategory('all'); }}
                className="text-xs text-brand-gold font-bold hover:underline"
              >
                عرض كل الأصناف
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product) => {
                const hasVariants = product.prices && Object.keys(product.prices).filter(k => k !== 'default').length > 0;
                const availableVariants = hasVariants ? Object.keys(product.prices!).filter(k => k !== 'default') : [];
                const activeVariant = selectedVariants[product.id] || availableVariants[0] || 'default';
                const displayPrice = hasVariants ? getVariantPrice(product, activeVariant) : product.price;

                return (
                  <div key={product.id} className="double-bezel-card group animate-slide-up">
                    <div className="double-bezel-card-inner flex flex-col justify-between">
                      {/* Image */}
                      <div className="relative aspect-video overflow-hidden bg-brand-dark/5">
                        <img 
                          src={product.image} 
                          alt={product.name} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]"
                          loading="lazy"
                        />
                        {product.isFeatured && (
                          <div className="absolute top-3 right-3 bg-brand-dark/75 backdrop-blur-sm text-brand-bg px-2.5 py-1 rounded-full text-[10px] font-bold flex items-center gap-1">
                            <Star size={10} className="text-brand-gold fill-brand-gold" />
                            <span>الأكثر طلباً</span>
                          </div>
                        )}
                      </div>

                      {/* Content */}
                      <div className="p-5 flex-1 flex flex-col justify-between">
                        <div className="space-y-2">
                          <h3 className="font-bold text-base text-brand-dark truncate">{product.name}</h3>
                          <p className="text-xs text-brand-dark/65 font-light leading-relaxed line-clamp-2 h-8">
                            {product.description}
                          </p>
                        </div>

                        {/* Sizes variant options */}
                        {hasVariants && (
                          <div className="mt-4 pt-3 border-t border-brand-dark/5">
                            <span className="block text-[10px] font-bold text-brand-dark/50 mb-1.5">اختر الحجم / النوع:</span>
                            <div className="flex flex-wrap gap-1">
                              {availableVariants.map((v) => (
                                <button
                                  key={v}
                                  type="button"
                                  onClick={() => setSelectedVariants(prev => ({ ...prev, [product.id]: v }))}
                                  className={`px-2 py-0.5 text-[9px] font-bold rounded transition-all duration-300 ${
                                    activeVariant === v
                                      ? 'bg-brand-dark text-brand-bg'
                                      : 'bg-brand-bg text-brand-dark/70 hover:bg-brand-card border border-brand-dark/5'
                                  }`}
                                >
                                  {variantLabels[v] || v} ({getVariantPrice(product, v)} ج.م)
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Cart add & price */}
                        <div className="flex items-center justify-between mt-6 pt-4 border-t border-brand-dark/5">
                          <span className="text-brand-orange font-black text-base">
                            {displayPrice} <span className="text-xs font-normal">جنيه</span>
                          </span>
                          
                          <button
                            onClick={() => handleAddToCart(product)}
                            className="flex items-center gap-2 px-4 py-2 bg-brand-dark text-brand-bg hover:bg-brand-gold hover:text-brand-dark rounded-full text-[11px] font-bold transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-0.5"
                          >
                            <ShoppingCart size={12} />
                            <span>إضافة للطلب</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

        </div>
      </main>

      <Footer />
      <CartSidebar />
    </>
  );
}
