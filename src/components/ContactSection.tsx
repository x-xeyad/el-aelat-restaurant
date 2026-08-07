'use client';

import React from 'react';
import { Phone, MapPin, Clock, ExternalLink, MessageCircle } from 'lucide-react';
import { useDb } from '../lib/dbProvider';

export default function ContactSection() {
  const { settings } = useDb();

  // Coordinates for the restaurant: 14 Samir Seyad Ahmed, Al-Manial, Old Cairo
  const mapEmbedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3454.4984534433604!2d31.2241617!3d30.016335!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14584742e88a38d7%3A0xe54b9d0b59b1062b!2sSamir%20Sayed%20Ahmed%2C%20Al%20Manial%20Al%20Gharbi%2C%20El%20Manial%2C%20Cairo%20Governorate!5e0!3m2!1sen!2seg!4v1700000000000!5m2!1sen!2seg";
  const externalMapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(settings.address)}`;

  return (
    <section className="py-24 bg-brand-bg relative overflow-hidden" id="contact">
      {/* Background decoration elements */}
      <div className="absolute top-10 right-0 w-72 h-72 bg-brand-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
          
          {/* Info Details Panel */}
          <div className="flex flex-col justify-between space-y-8">
            <div>
              <span className="text-[10px] uppercase tracking-[0.2em] bg-brand-gold/15 text-brand-gold-dark px-3.5 py-1 rounded-full font-bold">
                تواصل معنا وزيارتنا
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-brand-dark tracking-tight mt-4 mb-3">
                أين تجد مطعم العائلات؟
              </h2>
              <p className="text-brand-dark/60 font-light text-sm">
                نسعد باستقبالكم وتلبية طلباتكم على مدار الساعة. تواصل معنا مباشرة لأي استفسار أو للطلب السريع.
              </p>
            </div>

            {/* Structured Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* Address card */}
              <div className="double-bezel-card">
                <div className="double-bezel-card-inner p-5 space-y-3">
                  <div className="w-10 h-10 rounded-full bg-brand-dark text-brand-gold flex items-center justify-center">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-xs text-brand-dark">العنوان</h4>
                    <p className="text-xs text-brand-dark/65 font-light leading-relaxed mt-1">{settings.address}</p>
                  </div>
                </div>
              </div>

              {/* Contact numbers card */}
              <div className="double-bezel-card">
                <div className="double-bezel-card-inner p-5 space-y-3">
                  <div className="w-10 h-10 rounded-full bg-brand-dark text-brand-gold flex items-center justify-center">
                    <Phone size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-xs text-brand-dark">رقم الهاتف والتواصل</h4>
                    <p className="text-xs text-brand-dark/65 font-semibold mt-1 dir-ltr text-right">{settings.phone}</p>
                    <p className="text-[10px] text-brand-dark/40 font-light mt-0.5">متاح للاتصال المباشر</p>
                  </div>
                </div>
              </div>

              {/* Open Hours card */}
              <div className="double-bezel-card">
                <div className="double-bezel-card-inner p-5 space-y-3">
                  <div className="w-10 h-10 rounded-full bg-brand-dark text-brand-gold flex items-center justify-center">
                    <Clock size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-xs text-brand-dark">ساعات العمل</h4>
                    <p className="text-xs text-brand-dark/65 font-light mt-1">{settings.openHours}</p>
                    <p className="text-[10px] text-brand-dark/40 font-light mt-0.5">جاهزون لخدمتكم دائماً</p>
                  </div>
                </div>
              </div>

              {/* Plus Code card */}
              <div className="double-bezel-card">
                <div className="double-bezel-card-inner p-5 space-y-3">
                  <div className="w-10 h-10 rounded-full bg-brand-dark text-brand-gold flex items-center justify-center">
                    <ExternalLink size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-xs text-brand-dark">الموقع الرقمي (Plus Code)</h4>
                    <p className="text-xs text-brand-dark/65 font-mono mt-1">{settings.plusCode}</p>
                    <p className="text-[10px] text-brand-dark/40 font-light mt-0.5">المنيل القديم، القاهرة</p>
                  </div>
                </div>
              </div>

            </div>

            {/* Quick Actions buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-4">
              <a
                href={`tel:${settings.phone}`}
                className="flex items-center gap-2 px-6 py-3.5 bg-brand-dark hover:bg-brand-gold hover:text-brand-dark text-brand-bg font-bold rounded-xl text-xs transition-all duration-300 shadow-md"
              >
                <Phone size={14} />
                <span>اتصل بنا الآن</span>
              </a>

              <a
                href={externalMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3.5 bg-brand-card hover:bg-brand-dark hover:text-brand-bg text-brand-dark border border-brand-dark/10 font-bold rounded-xl text-xs transition-all duration-300"
              >
                <MapPin size={14} className="text-brand-gold" />
                <span>احصل على الاتجاهات (Google Maps)</span>
              </a>

              <a
                href={`https://wa.me/${settings.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3.5 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl text-xs transition-all duration-300 shadow-md"
              >
                <MessageCircle size={14} />
                <span>تحدث معنا عبر WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Map Embed Frame */}
          <div className="double-bezel-card min-h-[350px]">
            <div className="double-bezel-card-inner relative overflow-hidden h-full rounded-2xl border border-brand-dark/10">
              <iframe
                title="موقع مطعم العائلات على الخريطة"
                src={mapEmbedUrl}
                className="absolute inset-0 w-full h-full border-0"
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
