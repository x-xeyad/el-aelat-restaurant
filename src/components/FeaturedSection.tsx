'use client';

import React, { useState } from 'react';
import { ShoppingCart, Star } from 'lucide-react';
import { useDb } from '../lib/dbProvider';
import { useCart } from '../lib/cartProvider';
import { Product } from '../types/restaurant';

export default function FeaturedSection() {
  const { products } = useDb();
  const { addToCart } = useCart();
  const [selectedVariants, setSelectedVariants] = useState<{ [productId: string]: string }>({});

  const featured = products.filter(p => p.isFeatured && !p.isHidden).slice(0, 6);

  if (featured.length === 0) return null;

  // Helper to format variant names to Arabic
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

  return (
    <section className="py-24 bg-brand-bg relative overflow-hidden" id="featured">
      {/* Visual Background Orbs */}
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-brand-gold/5 rounded-full blur-3xl -translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-brand-orange/5 rounded-full blur-3xl translate-x-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] uppercase tracking-[0.2em] bg-brand-gold/15 text-brand-gold-dark px-3.5 py-1 rounded-full font-bold">
            قائمة التوصيات
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark tracking-tight mt-4 mb-3">
            أطباقنا المميزة الأكثر طلباً
          </h2>
          <p className="text-brand-dark/60 font-light text-sm">
            نخبة من أشهر وألذ المأكولات المصرية والشاورما المحضرة يومياً من مكونات طازجة لتصلك بأعلى جودة.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map((product) => {
            const hasVariants = product.prices && Object.keys(product.prices).filter(k => k !== 'default').length > 0;
            const availableVariants = hasVariants ? Object.keys(product.prices!).filter(k => k !== 'default') : [];
            const activeVariant = selectedVariants[product.id] || availableVariants[0] || 'default';
            const displayPrice = hasVariants ? getVariantPrice(product, activeVariant) : product.price;

            return (
              <div key={product.id} className="double-bezel-card group">
                <div className="double-bezel-card-inner flex flex-col justify-between">
                  {/* Card Image */}
                  <div className="relative aspect-video overflow-hidden">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]"
                      loading="lazy"
                    />
                    <div className="absolute top-3 right-3 bg-brand-dark/75 backdrop-blur-sm text-brand-bg px-2.5 py-1 rounded-full text-[10px] font-bold flex items-center gap-1">
                      <Star size={10} className="text-brand-gold fill-brand-gold" />
                      <span>مميز</span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div className="space-y-2">
                      <h3 className="font-bold text-lg text-brand-dark truncate">{product.name}</h3>
                      <p className="text-xs text-brand-dark/60 font-light leading-relaxed line-clamp-2 h-8">
                        {product.description}
                      </p>
                    </div>

                    {/* Variant Selector Tabs */}
                    {hasVariants && (
                      <div className="mt-4 pt-3 border-t border-brand-dark/5">
                        <span className="block text-[10px] font-bold text-brand-dark/50 mb-1.5">اختر الحجم / النوع:</span>
                        <div className="flex flex-wrap gap-1">
                          {availableVariants.map((v) => (
                            <button
                              key={v}
                              type="button"
                              onClick={() => setSelectedVariants(prev => ({ ...prev, [product.id]: v }))}
                              className={`px-2.5 py-1 text-[10px] font-bold rounded transition-all duration-300 ${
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

                    {/* Footer / Cart Add */}
                    <div className="flex items-center justify-between mt-6 pt-4 border-t border-brand-dark/5">
                      <span className="text-brand-orange font-black text-lg">
                        {displayPrice} <span className="text-xs font-normal">جنيه</span>
                      </span>
                      
                      <button
                        onClick={() => handleAddToCart(product)}
                        className="flex items-center gap-2 px-4 py-2 bg-brand-dark text-brand-bg hover:bg-brand-gold hover:text-brand-dark rounded-full text-xs font-bold transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-0.5"
                      >
                        <ShoppingCart size={13} />
                        <span>إضافة للطلب</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
