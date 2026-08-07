'use client';

import React from 'react';
import Link from 'next/link';
import { UtensilsCrossed, ShieldCheck, Users, Truck, ArrowLeft } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CartSidebar from '../components/CartSidebar';
import FeaturedSection from '../components/FeaturedSection';
import ReviewsSection from '../components/ReviewsSection';
import GallerySection from '../components/GallerySection';
import ContactSection from '../components/ContactSection';
import { useDb } from '../lib/dbProvider';

export default function Home() {
  const { settings } = useDb();

  return (
    <>
      {/* Navigation Headers */}
      <Navbar />

      {/* Hero Header Banner */}
      <section className="relative min-h-[90dvh] flex items-center justify-center pt-24 pb-16 overflow-hidden">
        {/* Full-width Cover Image */}
        <div className="absolute inset-0 z-0">
          <img
            src={settings.heroImageUrl || "https://images.unsplash.com/photo-1541518763669-27fef04b14ea?auto=format&fit=crop&w=1200&q=80"}
            alt="أكل مصري شاورما وفلافل"
            className="w-full h-full object-cover"
          />
          {/* Cinematic Dark Warm Backdrop Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-brand-bg via-brand-dark/75 to-brand-dark/90" />
        </div>

        {/* Hero Content */}
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10 text-white space-y-6 mt-10 animate-fade-in">
          <span className="inline-block text-brand-gold text-xs font-bold uppercase tracking-[0.2em] bg-white/10 backdrop-blur-sm px-4 py-1.5 rounded-full mb-2">
            مرحباً بكم في {settings.name}
          </span>
          
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-tight">
            الطعم المصري الأصيل... <span className="text-brand-gold">على أصوله</span>
          </h1>
          
          <p className="text-sm sm:text-base text-brand-bg/80 font-light max-w-xl mx-auto leading-relaxed">
            {settings.description || "أكلات مصرية وشاورما وفلافل بطعم تحبه العائلة."}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              href="/menu"
              className="group flex items-center gap-2 px-8 py-4 bg-brand-gold hover:bg-brand-gold-dark text-brand-dark font-black rounded-full text-sm transition-all duration-300 shadow-xl hover:-translate-y-0.5 active:translate-y-0"
            >
              <span>تصفح المنيو الكامل</span>
              <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            </Link>
            
            <Link
              href="/menu"
              className="px-8 py-4 bg-white/15 hover:bg-white/25 text-white font-bold rounded-full text-sm backdrop-blur-sm border border-white/10 transition-all duration-300"
            >
              اطلب الآن
            </Link>
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section className="py-24 bg-brand-card relative border-y border-brand-dark/5" id="why-us">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[10px] uppercase tracking-[0.2em] bg-brand-gold/15 text-brand-gold-dark px-3.5 py-1 rounded-full font-bold">
              مميزاتنا وقيمنا
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-brand-dark tracking-tight mt-4 mb-3">
              لماذا مطعم العائلات؟
            </h2>
            <p className="text-brand-dark/60 font-light text-sm">
              نهتم بأدق التفاصيل لنقدم لكم تجربة طعام مصرية تليق بلقاءاتكم العائلية.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "طعم مصري أصيل",
                desc: "نلتزم بالوصفات التراثية والبهارات السرية لنمنحكم طعماً يعيد ذكريات البيت المصري القديم.",
                icon: <UtensilsCrossed size={20} />
              },
              {
                title: "جودة ونظافة",
                desc: "نطبق أعلى معايير الجودة وسلامة الغذاء في تحضير وتعبئة كل طبق بكل حب وعناية.",
                icon: <ShieldCheck size={20} />
              },
              {
                title: "مناسب للعائلات",
                desc: "نوفر جلسات مريحة وخصوصية تامة تناسب جميع العائلات لقضاء أجمل الأوقات.",
                icon: <Users size={20} />
              },
              {
                title: "خدمة توصيل سريعة",
                desc: "أسطول توصيل سريع يضمن وصول طعامك ساخناً وطازجاً إلى باب منزلك في أسرع وقت.",
                icon: <Truck size={20} />
              }
            ].map((item, idx) => (
              <div key={idx} className="double-bezel-card">
                <div className="double-bezel-card-inner p-6 space-y-4">
                  <div className="w-12 h-12 rounded-full bg-brand-dark text-brand-gold flex items-center justify-center shadow-md">
                    {item.icon}
                  </div>
                  <h3 className="font-bold text-sm text-brand-dark">{item.title}</h3>
                  <p className="text-xs text-brand-dark/60 font-light leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Dishes Section */}
      <FeaturedSection />

      {/* Reviews Section */}
      <ReviewsSection />

      {/* Image Gallery Section */}
      <GallerySection />

      {/* Contact Section */}
      <ContactSection />

      {/* Footer Block */}
      <Footer />

      {/* Sidebar Checkout Cart Panel */}
      <CartSidebar />
    </>
  );
}
