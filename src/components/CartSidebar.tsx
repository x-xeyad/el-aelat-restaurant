'use client';

import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, Send } from 'lucide-react';
import { useCart } from '../lib/cartProvider';
import { useDb } from '../lib/dbProvider';
import { OrderType } from '../types/restaurant';

export default function CartSidebar() {
  const { cartItems, cartTotal, isCartOpen, setIsCartOpen, updateQuantity, removeFromCart, clearCart } = useCart();
  const { addOrder, settings } = useDb();

  // Checkout form state
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [orderType, setOrderType] = useState<OrderType>('delivery');
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  if (!isCartOpen) return null;

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};
    if (!customerName.trim()) newErrors.name = 'الرجاء إدخال الاسم';
    if (!customerPhone.trim()) newErrors.phone = 'الرجاء إدخال رقم الهاتف';
    if (orderType === 'delivery' && !customerAddress.trim()) {
      newErrors.address = 'الرجاء إدخال عنوان التوصيل بالتفصيل';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      // 1. Save to local mock database so Admin Dashboard tracks it
      const orderItems = cartItems.map(item => ({
        productId: item.productId,
        productName: item.productName,
        quantity: item.quantity,
        price: item.price,
        sizeName: item.sizeName
      }));

      const savedOrder = await addOrder({
        customerName,
        customerPhone,
        customerAddress: orderType === 'delivery' ? customerAddress : 'استلام من المطعم',
        total: cartTotal,
        orderType,
        items: orderItems
      });

      // 2. Format the WhatsApp message
      const orderTypeArabic = {
        delivery: 'توصيل للمنزل',
        takeaway: 'سفري / استلام',
        dine_in: 'داخل المطعم'
      }[orderType];

      let orderText = `*طـلـب جـديـد - ${settings.name}*\n`;
      orderText += `*رقم الطلب:* ${savedOrder.id}\n`;
      orderText += `----------------------------------------\n`;
      orderText += `*العميل:* ${customerName}\n`;
      orderText += `*الهاتف:* ${customerPhone}\n`;
      orderText += `*طريقة الطلب:* ${orderTypeArabic}\n`;
      if (orderType === 'delivery') {
        orderText += `*العنوان:* ${customerAddress}\n`;
      }
      orderText += `----------------------------------------\n`;
      orderText += `*الطلبات:*\n`;

      cartItems.forEach(item => {
        const sizeInfo = item.sizeName ? ` (${item.sizeName})` : '';
        orderText += `• ${item.productName}${sizeInfo} × ${item.quantity} = ${item.price * item.quantity} ج.م\n`;
      });

      orderText += `----------------------------------------\n`;
      orderText += `*الإجمالي الكلي:* ${cartTotal} ج.م\n`;
      
      // 3. Build WhatsApp URL and open
      const whatsappNumber = settings.whatsapp || "20225327037"; // fallback
      const cleanNumber = whatsappNumber.replace(/[^0-9]/g, '');
      const encodedText = encodeURIComponent(orderText);
      const whatsappUrl = `https://wa.me/${cleanNumber}?text=${encodedText}`;

      // Open in new tab
      window.open(whatsappUrl, '_blank');

      // 4. Clear state & close cart
      clearCart();
      setIsCartOpen(false);
      setCustomerName('');
      setCustomerPhone('');
      setCustomerAddress('');
      alert('تم تسجيل طلبك بنجاح وسيتم توجيهك الآن إلى واتساب لإرسال الطلب للمطعم.');
    } catch (err) {
      console.error(err);
      alert('حدث خطأ أثناء إتمام الطلب، يرجى المحاولة مرة أخرى.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop overlay */}
      <div 
        className="absolute inset-0 bg-brand-dark/40 backdrop-blur-sm transition-opacity duration-300"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="absolute inset-y-0 left-0 pl-10 max-w-full flex">
        {/* Drawer content panel */}
        <div className="w-screen max-w-md bg-brand-bg shadow-2xl flex flex-col h-full border-r border-brand-dark/10 animate-fade-in">
          {/* Header */}
          <div className="p-6 border-b border-brand-dark/5 flex items-center justify-between">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <span>سلة الطلبات</span>
              <span className="text-sm font-light text-brand-dark/50">({cartItems.length} صنف)</span>
            </h2>
            <button 
              onClick={() => setIsCartOpen(false)}
              className="p-2 text-brand-dark/60 hover:text-brand-gold hover:bg-brand-card rounded-full transition-all duration-300"
              aria-label="إغلاق السلة"
            >
              <X size={20} />
            </button>
          </div>

          {/* Cart items list */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cartItems.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-brand-dark/40 mb-4 font-light">سلتك فارغة حالياً... تصفح المنيو وأضف أكلاتك المفضلة!</p>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="px-6 py-2.5 bg-brand-dark hover:bg-brand-gold hover:text-brand-dark text-brand-bg font-bold rounded-full transition-all duration-300"
                >
                  تصفح المنيو
                </button>
              </div>
            ) : (
              cartItems.map((item, idx) => (
                <div key={`${item.productId}-${item.sizeName || idx}`} className="double-bezel-card">
                  <div className="double-bezel-card-inner p-3 flex gap-3 items-center">
                    {/* Item Image */}
                    {item.image && (
                      <img 
                        src={item.image} 
                        alt={item.productName}
                        className="w-16 h-16 object-cover rounded-lg border border-brand-dark/5"
                      />
                    )}
                    
                    {/* Item Details */}
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-sm text-brand-dark truncate">{item.productName}</h4>
                      {item.sizeName && (
                        <span className="inline-block text-[10px] text-brand-gold bg-brand-dark/5 px-2 py-0.5 rounded mt-0.5 font-medium">
                          {item.sizeName}
                        </span>
                      )}
                      <p className="text-xs text-brand-orange font-bold mt-1">{item.price} ج.م</p>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item.productId, item.sizeName, -1)}
                        className="p-1 bg-brand-bg hover:bg-brand-dark hover:text-brand-bg text-brand-dark rounded transition-colors duration-300 border border-brand-dark/10"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.productId, item.sizeName, 1)}
                        className="p-1 bg-brand-bg hover:bg-brand-dark hover:text-brand-bg text-brand-dark rounded transition-colors duration-300 border border-brand-dark/10"
                      >
                        <Plus size={12} />
                      </button>
                    </div>

                    {/* Remove Button */}
                    <button
                      onClick={() => removeFromCart(item.productId, item.sizeName)}
                      className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded transition-all duration-300"
                      aria-label="حذف العنصر"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Checkout & Subtotal Form */}
          {cartItems.length > 0 && (
            <div className="border-t border-brand-dark/10 bg-brand-card p-6 space-y-4">
              <div className="flex items-center justify-between text-base font-bold text-brand-dark">
                <span>المجموع الكلي:</span>
                <span className="text-brand-orange text-lg">{cartTotal} جنيه مصري</span>
              </div>

              {/* Checkout Form */}
              <form onSubmit={handleCheckout} className="space-y-3">
                <div>
                  <label htmlFor="customerName" className="block text-xs font-semibold text-brand-dark/70 mb-1">اسم العميل *</label>
                  <input
                    type="text"
                    id="customerName"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full px-3 py-2 bg-brand-bg border border-brand-dark/10 rounded-lg text-sm focus:outline-none focus:border-brand-gold"
                    placeholder="أدخل اسمك الكريم"
                  />
                  {errors.name && <p className="text-[10px] text-red-500 mt-0.5">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="customerPhone" className="block text-xs font-semibold text-brand-dark/70 mb-1">رقم الهاتف *</label>
                  <input
                    type="tel"
                    id="customerPhone"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full px-3 py-2 bg-brand-bg border border-brand-dark/10 rounded-lg text-sm focus:outline-none focus:border-brand-gold"
                    placeholder="مثال: 010XXXXXXXX"
                  />
                  {errors.phone && <p className="text-[10px] text-red-500 mt-0.5">{errors.phone}</p>}
                </div>

                {/* Delivery Type Tabs */}
                <div>
                  <span className="block text-xs font-semibold text-brand-dark/70 mb-1">طريقة الاستلام *</span>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'delivery', label: 'توصيل' },
                      { id: 'takeaway', label: 'سفري' },
                      { id: 'dine_in', label: 'محلي' }
                    ].map((type) => (
                      <button
                        key={type.id}
                        type="button"
                        onClick={() => setOrderType(type.id as OrderType)}
                        className={`py-1.5 text-xs font-bold rounded-lg border transition-all duration-300 ${
                          orderType === type.id
                            ? 'bg-brand-dark text-brand-bg border-brand-dark shadow-sm'
                            : 'bg-brand-bg text-brand-dark/70 border-brand-dark/10 hover:bg-brand-card'
                        }`}
                      >
                        {type.label}
                      </button>
                    ))}
                  </div>
                </div>

                {orderType === 'delivery' && (
                  <div>
                    <label htmlFor="customerAddress" className="block text-xs font-semibold text-brand-dark/70 mb-1">عنوان التوصيل بالتفصيل *</label>
                    <textarea
                      id="customerAddress"
                      rows={2}
                      value={customerAddress}
                      onChange={(e) => setCustomerAddress(e.target.value)}
                      className="w-full px-3 py-2 bg-brand-bg border border-brand-dark/10 rounded-lg text-sm focus:outline-none focus:border-brand-gold resize-none"
                      placeholder="رقم الشارع، المبنى، الدور، الشقة، وعلامة مميزة"
                    />
                    {errors.address && <p className="text-[10px] text-red-500 mt-0.5">{errors.address}</p>}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 py-3 bg-brand-orange hover:bg-brand-orange-light text-white font-bold rounded-xl shadow-md transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
                >
                  <Send size={16} />
                  <span>{isSubmitting ? 'جاري التوجيه...' : 'إتمام الطلب عبر WhatsApp'}</span>
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
