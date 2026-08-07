'use client';

import React, { useState } from 'react';
import { Star, MessageSquarePlus, X, User } from 'lucide-react';
import { useDb } from '../lib/dbProvider';

export default function ReviewsSection() {
  const { reviews, addReview, settings } = useDb();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [comment, setComment] = useState('');
  const [rating, setRating] = useState(5);

  const activeReviews = reviews.filter(r => r.isApproved);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;

    addReview({
      customerName: name,
      rating,
      comment
    });

    setName('');
    setComment('');
    setRating(5);
    setIsModalOpen(false);
    alert('نشكرك على تقييمك! تم نشر مراجعتك بنجاح.');
  };

  return (
    <section className="py-24 bg-brand-card relative overflow-hidden border-y border-brand-dark/5" id="reviews">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center mb-16">
          {/* Section Heading */}
          <div className="lg:col-span-2 space-y-4">
            <span className="text-[10px] uppercase tracking-[0.2em] bg-brand-gold/15 text-brand-gold-dark px-3.5 py-1 rounded-full font-bold">
              آراء ومراجعات عملائنا
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-brand-dark tracking-tight">
              ماذا يقول الناس عن مطعم العائلات؟
            </h2>
            <p className="text-brand-dark/60 font-light text-sm max-w-xl">
              ثقة عملائنا هي سر نجاحنا وتطويرنا المستمر. نحن فخورون بخدمتكم وتوفير تجربة طعام مصرية لا تُنسى.
            </p>
          </div>

          {/* Aggregated Rating Stats */}
          <div className="bg-brand-bg border border-brand-dark/5 p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm">
            <div className="text-center sm:text-right">
              <span className="block text-4xl font-black text-brand-dark">{settings.rating.toFixed(1)}</span>
              <div className="flex items-center gap-1 justify-center sm:justify-start mt-1">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={14} 
                    className={i < Math.floor(settings.rating) ? 'text-brand-gold fill-brand-gold' : 'text-brand-dark/15'} 
                  />
                ))}
              </div>
              <span className="block text-xs font-light text-brand-dark/55 mt-1.5">{settings.reviewsCount.toLocaleString()} مراجعة</span>
            </div>

            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 px-5 py-3 bg-brand-dark hover:bg-brand-gold hover:text-brand-dark text-brand-bg font-bold rounded-xl text-xs transition-all duration-300 shadow-md"
            >
              <MessageSquarePlus size={14} />
              <span>أضف مراجعتك الآن</span>
            </button>
          </div>
        </div>

        {/* Reviews Grid / Mobile Carousel Scrollable container */}
        <div className="flex md:grid md:grid-cols-3 gap-6 overflow-x-auto pb-6 md:pb-0 snap-x scrollbar-thin">
          {activeReviews.map((rev) => (
            <div 
              key={rev.id} 
              className="double-bezel-card min-w-[280px] w-[85%] md:w-auto snap-center flex-shrink-0"
            >
              <div className="double-bezel-card-inner p-6 flex flex-col justify-between h-full">
                <div className="space-y-4">
                  {/* Rating & Date */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          size={12} 
                          className={i < rev.rating ? 'text-brand-gold fill-brand-gold' : 'text-brand-dark/15'} 
                        />
                      ))}
                    </div>
                    <span className="text-[10px] text-brand-dark/40 font-light">{rev.date}</span>
                  </div>
                  {/* Review Text */}
                  <p className="text-xs text-brand-dark/75 leading-relaxed font-light min-h-[60px]">
                    "{rev.comment}"
                  </p>
                </div>

                {/* Review Author */}
                <div className="flex items-center gap-3 pt-4 border-t border-brand-dark/5 mt-6">
                  <div className="w-8 h-8 rounded-full bg-brand-dark/5 border border-brand-dark/10 flex items-center justify-center text-brand-gold">
                    <User size={14} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-brand-dark">{rev.customerName}</h4>
                    <span className="text-[9px] text-brand-dark/40 font-light">عميل موثق</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Review Modal Form */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-brand-dark/40 backdrop-blur-sm" onClick={() => setIsModalOpen(false)} />
          
          <div className="bg-brand-bg w-full max-w-md rounded-2xl shadow-2xl relative z-10 border border-brand-dark/10 overflow-hidden animate-scale-in">
            <div className="p-6 border-b border-brand-dark/5 flex items-center justify-between">
              <h3 className="text-base font-bold">أضف مراجعتك ورأيك الكريم</h3>
              <button 
                onClick={() => setIsModalOpen(false)} 
                className="p-1 text-brand-dark/50 hover:text-brand-gold rounded-full transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmitReview} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-brand-dark/70 mb-1.5">التقييم بالنجوم</label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className="p-1 hover:scale-110 transition-transform"
                    >
                      <Star 
                        size={24} 
                        className={star <= rating ? 'text-brand-gold fill-brand-gold' : 'text-brand-dark/15'} 
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="revName" className="block text-xs font-semibold text-brand-dark/70 mb-1">الاسم الكريم *</label>
                <input
                  type="text"
                  id="revName"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 bg-brand-bg border border-brand-dark/10 rounded-lg text-xs focus:outline-none focus:border-brand-gold"
                  placeholder="أدخل اسمك"
                />
              </div>

              <div>
                <label htmlFor="revComment" className="block text-xs font-semibold text-brand-dark/70 mb-1">التعليق والملاحظات *</label>
                <textarea
                  id="revComment"
                  rows={4}
                  required
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="w-full px-3 py-2 bg-brand-bg border border-brand-dark/10 rounded-lg text-xs focus:outline-none focus:border-brand-gold resize-none"
                  placeholder="أكتب رأيك بالتفصيل هنا..."
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-brand-dark hover:bg-brand-gold hover:text-brand-dark text-brand-bg font-bold rounded-xl text-xs transition-all duration-300 shadow-md"
              >
                إرسال المراجعة
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
