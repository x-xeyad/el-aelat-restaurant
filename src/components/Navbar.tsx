'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ShoppingBag, Phone, Settings as SettingsIcon } from 'lucide-react';
import { useCart } from '../lib/cartProvider';
import { useDb } from '../lib/dbProvider';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { cartCount, setIsCartOpen } = useCart();
  const { settings } = useDb();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'الرئيسية', href: '/' },
    { name: 'المنيو', href: '/menu' },
    { name: 'معرض الصور', href: '/#gallery' },
    { name: 'المراجعات', href: '/#reviews' },
    { name: 'لماذا نحن؟', href: '/#why-us' },
    { name: 'تواصل معنا', href: '/#contact' },
  ];

  return (
    <header className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
      scrolled 
        ? 'py-4 bg-brand-bg/85 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.03)] border-b border-brand-dark/5' 
        : 'py-6 bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center justify-between">
          {/* Logo & Name */}
          <div className="flex items-center">
            <Link href="/" className="group flex items-center gap-2">
              <span className="text-2xl font-black tracking-tight text-brand-dark transition-colors duration-300 group-hover:text-brand-gold">
                {settings.name || "مطعم العائلات"}
              </span>
            </Link>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition-colors duration-300 ${
                  pathname === link.href.split('#')[0]
                    ? 'text-brand-gold hover:text-brand-gold-dark'
                    : 'text-brand-dark/70 hover:text-brand-dark'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Actions: Cart, Phone, Admin */}
          <div className="flex items-center gap-3">
            {/* Phone Quick Call */}
            <a 
              href={`tel:${settings.phone}`}
              className="hidden lg:flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-brand-card hover:bg-brand-dark hover:text-brand-bg text-brand-dark border border-brand-dark/10 rounded-full transition-all duration-300"
            >
              <Phone size={14} className="text-brand-gold" />
              <span>{settings.phone}</span>
            </a>

            {/* Admin Link */}
            <Link
              href="/admin"
              className="p-2 text-brand-dark/65 hover:text-brand-gold rounded-full hover:bg-brand-card transition-all duration-300"
              title="لوحة التحكم"
            >
              <SettingsIcon size={20} />
            </Link>

            {/* Shopping Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 bg-brand-dark text-brand-bg hover:bg-brand-gold hover:text-brand-dark rounded-full transition-all duration-300 focus:outline-none"
              aria-label="سلة المشتريات"
            >
              <ShoppingBag size={18} />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-brand-orange text-[10px] font-bold text-white ring-2 ring-brand-bg animate-scale-in">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Hamburger menu toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 md:hidden text-brand-dark hover:text-brand-gold focus:outline-none transition-colors duration-300"
              aria-label="فتح القائمة"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Nav Overlay Menu */}
      <div className={`md:hidden fixed inset-0 top-[73px] z-30 bg-brand-bg/95 backdrop-blur-lg transform transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="flex flex-col p-6 gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={`text-lg font-bold border-b border-brand-dark/5 pb-2 transition-colors duration-300 ${
                pathname === link.href.split('#')[0]
                  ? 'text-brand-gold'
                  : 'text-brand-dark'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <a
            href={`tel:${settings.phone}`}
            className="flex items-center justify-center gap-2 w-full py-3.5 bg-brand-dark text-brand-bg font-bold rounded-xl mt-4 hover:bg-brand-gold hover:text-brand-dark transition-all duration-300 shadow-lg"
          >
            <Phone size={18} />
            <span>اتصل الآن ({settings.phone})</span>
          </a>
        </div>
      </div>
    </header>
  );
}
