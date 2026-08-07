'use client';

import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { useDb } from '../lib/dbProvider';

export default function GallerySection() {
  const { gallery } = useDb();
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [activeFilter, setActiveFilter] = useState('الكل');

  const categories = ['الكل', ...Array.from(new Set(gallery.map(img => img.category)))];

  const filteredImages = activeFilter === 'الكل' 
    ? gallery 
    : gallery.filter(img => img.category === activeFilter);

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIdx === null) return;
    setSelectedIdx((selectedIdx + 1) % filteredImages.length);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIdx === null) return;
    setSelectedIdx((selectedIdx - 1 + filteredImages.length) % filteredImages.length);
  };

  return (
    <section className="py-24 bg-brand-bg relative overflow-hidden" id="gallery">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title block */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[10px] uppercase tracking-[0.2em] bg-brand-gold/15 text-brand-gold-dark px-3.5 py-1 rounded-full font-bold">
            البوم العائلات البصري
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-dark tracking-tight mt-4 mb-3">
            شاهد أطباقنا وأجواءنا المميزة
          </h2>
          <p className="text-brand-dark/60 font-light text-sm">
            ألبوم صور فوتوغرافية يبرز تفاصيل تحضير أطباقنا، جودة مطبخنا، وجلساتنا الدافئة المخصصة للعائلات.
          </p>
        </div>

        {/* Categories Tabs Filter */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveFilter(cat);
                setSelectedIdx(null);
              }}
              className={`px-5 py-2 text-xs font-bold rounded-full transition-all duration-300 ${
                activeFilter === cat
                  ? 'bg-brand-dark text-brand-bg shadow-sm'
                  : 'bg-brand-card text-brand-dark/70 hover:bg-brand-dark/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Asymmetric Bento Grid / Grid Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((img, idx) => (
            <div 
              key={img.id}
              onClick={() => setSelectedIdx(idx)}
              className="double-bezel-card group cursor-pointer"
            >
              <div className="double-bezel-card-inner aspect-square relative overflow-hidden">
                <img 
                  src={img.url} 
                  alt={img.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]"
                  loading="lazy"
                />
                
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-brand-dark/45 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                  <div className="flex items-center justify-between text-brand-bg">
                    <div>
                      <span className="block text-[10px] text-brand-gold uppercase tracking-wider font-bold">{img.category}</span>
                      <h4 className="font-bold text-sm leading-tight mt-0.5">{img.title}</h4>
                    </div>
                    <span className="p-2 bg-white/10 rounded-full hover:bg-brand-gold hover:text-brand-dark transition-colors duration-300">
                      <Maximize2 size={14} />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Overlay */}
      {selectedIdx !== null && (
        <div 
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setSelectedIdx(null)}
        >
          {/* Close button */}
          <button 
            onClick={() => setSelectedIdx(null)}
            className="absolute top-6 left-6 p-2.5 bg-white/10 hover:bg-brand-gold hover:text-brand-dark text-white rounded-full transition-all duration-300"
            aria-label="إغلاق المعرض"
          >
            <X size={20} />
          </button>

          {/* Navigation Controls */}
          <button 
            onClick={handlePrev}
            className="absolute right-6 p-2.5 bg-white/10 hover:bg-brand-gold hover:text-brand-dark text-white rounded-full transition-all duration-300"
            aria-label="الصورة السابقة"
          >
            <ChevronRight size={20} />
          </button>

          <button 
            onClick={handleNext}
            className="absolute left-6 p-2.5 bg-white/10 hover:bg-brand-gold hover:text-brand-dark text-white rounded-full transition-all duration-300"
            aria-label="الصورة التالية"
          >
            <ChevronLeft size={20} />
          </button>

          {/* Image Contain Box */}
          <div 
            className="max-w-4xl max-h-[80vh] flex flex-col items-center gap-4 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <img 
              src={filteredImages[selectedIdx].url} 
              alt={filteredImages[selectedIdx].title} 
              className="max-w-full max-h-[70vh] object-contain rounded-lg shadow-2xl border border-white/10"
            />
            <div className="text-center text-white">
              <span className="inline-block text-[10px] text-brand-gold font-bold px-2 py-0.5 rounded bg-white/10 uppercase tracking-wider">
                {filteredImages[selectedIdx].category}
              </span>
              <h4 className="text-base font-bold mt-1.5">{filteredImages[selectedIdx].title}</h4>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
