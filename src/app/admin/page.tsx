'use client';

import React, { useState } from 'react';
import { useDb } from '../../lib/dbProvider';
import { Product, Category, OrderStatus, Review, RestaurantSettings, OrderType, ProductPrices } from '../../types/restaurant';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { ClipboardList, PlusCircle, Settings, MessageSquare, Star, Trash2, Edit3, Eye, EyeOff, Save, FolderPlus, Layers } from 'lucide-react';

type AdminTab = 'orders' | 'products' | 'categories' | 'reviews' | 'settings';

export default function AdminDashboard() {
  const {
    settings, updateSettings,
    categories, addCategory, updateCategory, deleteCategory,
    products, addProduct, updateProduct, deleteProduct,
    orders, updateOrderStatus, deleteOrder,
    reviews, updateReview, deleteReview, addReview
  } = useDb();

  const [activeTab, setActiveTab] = useState<AdminTab>('orders');

  // Products CRUD State
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [newProdName, setNewProdName] = useState('');
  const [newProdDesc, setNewProdDesc] = useState('');
  const [newProdPrice, setNewProdPrice] = useState(0);
  const [newProdImage, setNewProdImage] = useState('');
  const [newProdCat, setNewProdCat] = useState('');
  const [newProdFeatured, setNewProdFeatured] = useState(false);
  const [newProdHidden, setNewProdHidden] = useState(false);
  
  // Custom multi-price inputs
  const [hasVariants, setHasVariants] = useState(false);
  const [variantM, setVariantM] = useState<number | ''>('');
  const [variantL, setVariantL] = useState<number | ''>('');
  const [variantS, setVariantS] = useState<number | ''>('');
  const [variantCrepe, setVariantCrepe] = useState<number | ''>('');
  const [variantKaiser, setVariantKaiser] = useState<number | ''>('');

  // Categories State
  const [newCatName, setNewCatName] = useState('');
  const [newCatOrder, setNewCatOrder] = useState(1);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);

  // Settings State
  const [setGeneral, setSetGeneral] = useState<RestaurantSettings>({ ...settings });

  // Reviews State
  const [newRevName, setNewRevName] = useState('');
  const [newRevComment, setNewRevComment] = useState('');
  const [newRevRating, setNewRevRating] = useState(5);

  const handleProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdName.trim() || !newProdCat) {
      alert('الرجاء تعبئة اسم المنتج والتصنيف');
      return;
    }

    const pricesObj: ProductPrices = {};
    if (hasVariants) {
      if (variantM !== '') pricesObj.M = Number(variantM);
      if (variantL !== '') pricesObj.L = Number(variantL);
      if (variantS !== '') pricesObj.S = Number(variantS);
      if (variantCrepe !== '') pricesObj.crepe = Number(variantCrepe);
      if (variantKaiser !== '') pricesObj.kaiser = Number(variantKaiser);
    }
    pricesObj.default = Number(newProdPrice);

    const productData = {
      name: newProdName,
      description: newProdDesc,
      price: hasVariants ? (Number(variantM) || Number(newProdPrice) || 0) : Number(newProdPrice),
      prices: hasVariants && Object.keys(pricesObj).length > 1 ? pricesObj : undefined,
      image: newProdImage || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80",
      categoryId: newProdCat,
      isFeatured: newProdFeatured,
      isHidden: newProdHidden
    };

    if (editingProduct) {
      updateProduct({ ...productData, id: editingProduct.id });
      setEditingProduct(null);
      alert('تم تعديل المنتج بنجاح');
    } else {
      addProduct(productData);
      alert('تم إضافة المنتج بنجاح');
    }

    // Reset inputs
    resetProductForm();
  };

  const startEditProduct = (prod: Product) => {
    setEditingProduct(prod);
    setNewProdName(prod.name);
    setNewProdDesc(prod.description);
    setNewProdPrice(prod.price);
    setNewProdImage(prod.image);
    setNewProdCat(prod.categoryId);
    setNewProdFeatured(prod.isFeatured);
    setNewProdHidden(prod.isHidden);

    if (prod.prices) {
      setHasVariants(true);
      setVariantM(prod.prices.M ?? '');
      setVariantL(prod.prices.L ?? '');
      setVariantS(prod.prices.S ?? '');
      setVariantCrepe(prod.prices.crepe ?? '');
      setVariantKaiser(prod.prices.kaiser ?? '');
    } else {
      setHasVariants(false);
      setVariantM('');
      setVariantL('');
      setVariantS('');
      setVariantCrepe('');
      setVariantKaiser('');
    }
  };

  const resetProductForm = () => {
    setEditingProduct(null);
    setNewProdName('');
    setNewProdDesc('');
    setNewProdPrice(0);
    setNewProdImage('');
    setNewProdCat('');
    setNewProdFeatured(false);
    setNewProdHidden(false);
    setHasVariants(false);
    setVariantM('');
    setVariantL('');
    setVariantS('');
    setVariantCrepe('');
    setVariantKaiser('');
  };

  const handleCategorySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim()) return;

    if (editingCategory) {
      updateCategory({
        id: editingCategory.id,
        name: newCatName,
        displayOrder: Number(newCatOrder),
        isActive: editingCategory.isActive
      });
      setEditingCategory(null);
      alert('تم تعديل التصنيف');
    } else {
      addCategory({
        name: newCatName,
        displayOrder: Number(newCatOrder),
        isActive: true
      });
      alert('تم إضافة التصنيف الجديد');
    }

    setNewCatName('');
    setNewCatOrder(1);
  };

  const handleSettingsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(setGeneral);
    alert('تم حفظ إعدادات المطعم وتحديث كافة الصفحات تلقائياً!');
  };

  const handleAddReviewAdmin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRevName.trim() || !newRevComment.trim()) return;
    addReview({
      customerName: newRevName,
      comment: newRevComment,
      rating: newRevRating
    });
    setNewRevName('');
    setNewRevComment('');
    alert('تم إضافة المراجعة بنجاح');
  };

  const statusColors: { [key in OrderStatus]: string } = {
    new: 'bg-blue-100 text-blue-800 border-blue-200',
    preparing: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    ready: 'bg-purple-100 text-purple-800 border-purple-200',
    delivering: 'bg-indigo-100 text-indigo-800 border-indigo-200',
    completed: 'bg-green-100 text-green-800 border-green-200',
    cancelled: 'bg-red-100 text-red-800 border-red-200'
  };

  const statusLabels: { [key in OrderStatus]: string } = {
    new: 'جديد',
    preparing: 'تحت التحضير',
    ready: 'جاهز للاستلام',
    delivering: 'خارج للتوصيل',
    completed: 'مكتمل',
    cancelled: 'ملغي'
  };

  return (
    <>
      <Navbar />

      <main className="flex-grow pt-32 pb-24 bg-brand-bg relative min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="mb-10 text-center md:text-right">
            <h1 className="text-3xl font-black text-brand-dark">لوحة تحكم المدير</h1>
            <p className="text-xs text-brand-dark/50 mt-1">إدارة الطلبات، المنتجات، المنيو، المراجعات، وضبط هوية المطعم بالكامل.</p>
          </div>

          {/* Navigation Tabs */}
          <div className="flex flex-wrap gap-2 mb-8 border-b border-brand-dark/10 pb-4">
            {[
              { id: 'orders', label: 'إدارة الطلبات', icon: <ClipboardList size={16} /> },
              { id: 'products', label: 'المنتجات', icon: <PlusCircle size={16} /> },
              { id: 'categories', label: 'التصنيفات', icon: <Layers size={16} /> },
              { id: 'reviews', label: 'المراجعات', icon: <MessageSquare size={16} /> },
              { id: 'settings', label: 'إعدادات المطعم', icon: <Settings size={16} /> },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as AdminTab)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-brand-dark text-brand-bg shadow'
                    : 'bg-brand-card text-brand-dark/70 hover:bg-brand-dark/5'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* --- Tab Content --- */}
          
          {/* 1. ORDERS TAB */}
          {activeTab === 'orders' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <span>الطلبات الواردة</span>
                <span className="text-xs font-light text-brand-dark/55">({orders.length} طلب)</span>
              </h2>

              {orders.length === 0 ? (
                <div className="text-center py-20 bg-brand-card rounded-2xl border border-brand-dark/5">
                  <p className="text-brand-dark/40 font-light">لا توجد طلبات مسجلة حالياً...</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-6">
                  {orders.map((order) => (
                    <div key={order.id} className="double-bezel-card">
                      <div className="double-bezel-card-inner p-6">
                        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-brand-dark/5 pb-4 mb-4">
                          <div>
                            <span className="text-xs font-black text-brand-gold">{order.id}</span>
                            <span className="text-xs text-brand-dark/40 font-light mr-4">
                              {new Date(order.createdAt).toLocaleString('ar-EG')}
                            </span>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className={`px-3 py-1 rounded-full text-xs font-bold border ${statusColors[order.status]}`}>
                              {statusLabels[order.status]}
                            </span>
                            <select
                              value={order.status}
                              onChange={(e) => updateOrderStatus(order.id, e.target.value as OrderStatus)}
                              className="px-3 py-1 bg-brand-bg border border-brand-dark/10 rounded-lg text-xs focus:outline-none"
                            >
                              <option value="new">جديد</option>
                              <option value="preparing">قيد التحضير</option>
                              <option value="ready">جاهز</option>
                              <option value="delivering">خرج للتوصيل</option>
                              <option value="completed">مكتمل</option>
                              <option value="cancelled">ملغي</option>
                            </select>
                            <button
                              onClick={() => { if(confirm('هل أنت متأكد من حذف هذا الطلب؟')) deleteOrder(order.id); }}
                              className="p-1 text-red-500 hover:text-red-700 hover:bg-red-50 rounded transition-colors"
                              title="حذف الطلب"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>

                        {/* Customer & Order details */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
                          <div>
                            <h4 className="font-bold text-brand-dark mb-2">بيانات العميل</h4>
                            <p className="text-brand-dark/85 font-light"><strong className="font-bold">الاسم:</strong> {order.customerName}</p>
                            <p className="text-brand-dark/85 font-light mt-1"><strong className="font-bold">الهاتف:</strong> {order.customerPhone}</p>
                            <p className="text-brand-dark/85 font-light mt-1"><strong className="font-bold">العنوان:</strong> {order.customerAddress}</p>
                          </div>

                          <div className="md:col-span-2">
                            <h4 className="font-bold text-brand-dark mb-2">المنتجات المطلوبة</h4>
                            <ul className="space-y-2 border-r border-brand-dark/5 pr-4">
                              {order.items.map((item, idx) => (
                                <li key={idx} className="flex justify-between items-center text-brand-dark/80">
                                  <span>
                                    {item.productName} 
                                    {item.sizeName ? ` (${item.sizeName})` : ''} 
                                    <strong className="text-brand-gold font-bold mr-1">× {item.quantity}</strong>
                                  </span>
                                  <span className="font-semibold">{item.price * item.quantity} ج.م</span>
                                </li>
                              ))}
                            </ul>
                            <div className="border-t border-brand-dark/5 mt-4 pt-3 flex justify-between items-center font-bold">
                              <span>المجموع الكلي:</span>
                              <span className="text-brand-orange text-sm">{order.total} جنيه مصري</span>
                            </div>
                          </div>
                        </div>

                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 2. PRODUCTS TAB */}
          {activeTab === 'products' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
              
              {/* Product Form */}
              <div className="double-bezel-card">
                <form onSubmit={handleProductSubmit} className="double-bezel-card-inner p-6 space-y-4">
                  <h3 className="text-base font-bold flex items-center gap-2">
                    {editingProduct ? <Edit3 size={16} /> : <PlusCircle size={16} />}
                    <span>{editingProduct ? 'تعديل منتج' : 'إضافة منتج جديد'}</span>
                  </h3>

                  <div>
                    <label className="block text-xs font-semibold text-brand-dark/70 mb-1">اسم المنتج *</label>
                    <input
                      type="text"
                      required
                      value={newProdName}
                      onChange={(e) => setNewProdName(e.target.value)}
                      className="w-full px-3 py-2 bg-brand-bg border border-brand-dark/10 rounded-lg text-xs focus:outline-none focus:border-brand-gold"
                      placeholder="مثال: سجق جريل"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-brand-dark/70 mb-1">التصنيف *</label>
                    <select
                      required
                      value={newProdCat}
                      onChange={(e) => setNewProdCat(e.target.value)}
                      className="w-full px-3 py-2 bg-brand-bg border border-brand-dark/10 rounded-lg text-xs focus:outline-none focus:border-brand-gold"
                    >
                      <option value="">اختر التصنيف</option>
                      {categories.map(c => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-brand-dark/70 mb-1">الوصف</label>
                    <textarea
                      rows={2}
                      value={newProdDesc}
                      onChange={(e) => setNewProdDesc(e.target.value)}
                      className="w-full px-3 py-2 bg-brand-bg border border-brand-dark/10 rounded-lg text-xs focus:outline-none focus:border-brand-gold resize-none"
                      placeholder="وصف مختصر لمكونات الطبق..."
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-brand-dark/70 mb-1">رابط الصورة (URL)</label>
                    <input
                      type="text"
                      value={newProdImage}
                      onChange={(e) => setNewProdImage(e.target.value)}
                      className="w-full px-3 py-2 bg-brand-bg border border-brand-dark/10 rounded-lg text-xs focus:outline-none focus:border-brand-gold"
                      placeholder="https://..."
                    />
                  </div>

                  {/* Multi-price check */}
                  <div className="flex items-center gap-2 pt-2">
                    <input
                      type="checkbox"
                      id="hasVariants"
                      checked={hasVariants}
                      onChange={(e) => setHasVariants(e.target.checked)}
                      className="rounded text-brand-gold"
                    />
                    <label htmlFor="hasVariants" className="text-xs font-semibold text-brand-dark">يحتوي على أحجام / أسعار متعددة</label>
                  </div>

                  {hasVariants ? (
                    <div className="grid grid-cols-2 gap-3 p-3 bg-brand-card rounded-lg border border-brand-dark/5 text-[10px] space-y-1">
                      <div className="col-span-2 text-xs font-bold text-brand-gold mb-1">أدخل الأسعار حسب الحجم/النوع (جنيه):</div>
                      <div>
                        <label className="block mb-0.5 font-bold">وسط (M)</label>
                        <input
                          type="number"
                          value={variantM}
                          onChange={(e) => setVariantM(e.target.value !== '' ? Number(e.target.value) : '')}
                          className="w-full p-1 bg-brand-bg border border-brand-dark/10 rounded"
                        />
                      </div>
                      <div>
                        <label className="block mb-0.5 font-bold">كبير (L)</label>
                        <input
                          type="number"
                          value={variantL}
                          onChange={(e) => setVariantL(e.target.value !== '' ? Number(e.target.value) : '')}
                          className="w-full p-1 bg-brand-bg border border-brand-dark/10 rounded"
                        />
                      </div>
                      <div>
                        <label className="block mb-0.5 font-bold">سوبر (S)</label>
                        <input
                          type="number"
                          value={variantS}
                          onChange={(e) => setVariantS(e.target.value !== '' ? Number(e.target.value) : '')}
                          className="w-full p-1 bg-brand-bg border border-brand-dark/10 rounded"
                        />
                      </div>
                      <div>
                        <label className="block mb-0.5 font-bold">كريب</label>
                        <input
                          type="number"
                          value={variantCrepe}
                          onChange={(e) => setVariantCrepe(e.target.value !== '' ? Number(e.target.value) : '')}
                          className="w-full p-1 bg-brand-bg border border-brand-dark/10 rounded"
                        />
                      </div>
                      <div className="col-span-2">
                        <label className="block mb-0.5 font-bold">كايزر</label>
                        <input
                          type="number"
                          value={variantKaiser}
                          onChange={(e) => setVariantKaiser(e.target.value !== '' ? Number(e.target.value) : '')}
                          className="w-full p-1 bg-brand-bg border border-brand-dark/10 rounded"
                        />
                      </div>
                    </div>
                  ) : (
                    <div>
                      <label className="block text-xs font-semibold text-brand-dark/70 mb-1">السعر الافتراضي (جنيه) *</label>
                      <input
                        type="number"
                        required
                        value={newProdPrice}
                        onChange={(e) => setNewProdPrice(Number(e.target.value))}
                        className="w-full px-3 py-2 bg-brand-bg border border-brand-dark/10 rounded-lg text-xs focus:outline-none focus:border-brand-gold"
                      />
                    </div>
                  )}

                  {/* Toggles */}
                  <div className="flex gap-4 pt-2">
                    <label className="flex items-center gap-1.5 text-xs">
                      <input
                        type="checkbox"
                        checked={newProdFeatured}
                        onChange={(e) => setNewProdFeatured(e.target.checked)}
                        className="rounded text-brand-gold"
                      />
                      <span>طبق مميز (Featured)</span>
                    </label>
                    
                    <label className="flex items-center gap-1.5 text-xs">
                      <input
                        type="checkbox"
                        checked={newProdHidden}
                        onChange={(e) => setNewProdHidden(e.target.checked)}
                        className="rounded text-brand-gold"
                      />
                      <span>إخفاء المنتج</span>
                    </label>
                  </div>

                  <div className="flex gap-2 pt-4">
                    <button
                      type="submit"
                      className="flex-grow flex items-center justify-center gap-2 py-2 bg-brand-dark hover:bg-brand-gold hover:text-brand-dark text-brand-bg font-bold rounded-lg text-xs transition-colors shadow-sm"
                    >
                      <Save size={14} />
                      <span>{editingProduct ? 'حفظ التعديلات' : 'إضافة المنتج'}</span>
                    </button>
                    {editingProduct && (
                      <button
                        type="button"
                        onClick={resetProductForm}
                        className="px-4 py-2 bg-brand-card hover:bg-brand-dark/10 text-brand-dark font-bold rounded-lg text-xs transition-colors"
                      >
                        إلغاء
                      </button>
                    )}
                  </div>
                </form>
              </div>

              {/* Products list grid */}
              <div className="lg:col-span-2 space-y-4">
                <h3 className="text-base font-bold">المنتجات المتاحة</h3>
                
                <div className="grid grid-cols-1 gap-4">
                  {products.map((prod) => (
                    <div key={prod.id} className="double-bezel-card">
                      <div className="double-bezel-card-inner p-4 flex items-center gap-4">
                        <img
                          src={prod.image}
                          alt={prod.name}
                          className="w-14 h-14 object-cover rounded-lg border border-brand-dark/5"
                        />
                        <div className="flex-grow min-w-0">
                          <div className="flex items-center gap-2">
                            <h4 className="font-bold text-sm text-brand-dark truncate">{prod.name}</h4>
                            {prod.isFeatured && (
                              <span className="px-1.5 py-0.5 bg-brand-gold/20 text-brand-gold-dark text-[8px] font-bold rounded">مميز</span>
                            )}
                            {prod.isHidden && (
                              <span className="px-1.5 py-0.5 bg-red-100 text-red-800 text-[8px] font-bold rounded">مخفي</span>
                            )}
                          </div>
                          <p className="text-[10px] text-brand-dark/50 truncate mt-0.5">{prod.description}</p>
                          <p className="text-xs text-brand-orange font-bold mt-1">
                            {prod.prices ? 'أسعار متعددة' : `${prod.price} ج.م`}
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => startEditProduct(prod)}
                            className="p-2 bg-brand-card hover:bg-brand-gold hover:text-brand-dark text-brand-dark rounded-lg transition-colors"
                            title="تعديل المنتج"
                          >
                            <Edit3 size={14} />
                          </button>
                          <button
                            onClick={() => {
                              updateProduct({ ...prod, isHidden: !prod.isHidden });
                            }}
                            className={`p-2 rounded-lg transition-colors ${
                              prod.isHidden ? 'bg-red-50 text-red-600 hover:bg-red-100' : 'bg-brand-card hover:bg-brand-dark/10'
                            }`}
                            title={prod.isHidden ? 'إظهار المنتج' : 'إخفاء المنتج'}
                          >
                            {prod.isHidden ? <EyeOff size={14} /> : <Eye size={14} />}
                          </button>
                          <button
                            onClick={() => { if (confirm('هل أنت متأكد من حذف المنتج؟')) deleteProduct(prod.id); }}
                            className="p-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg transition-colors"
                            title="حذف المنتج"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* 3. CATEGORIES TAB */}
          {activeTab === 'categories' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
              {/* Category Form */}
              <div className="double-bezel-card">
                <form onSubmit={handleCategorySubmit} className="double-bezel-card-inner p-6 space-y-4">
                  <h3 className="text-base font-bold flex items-center gap-2">
                    <FolderPlus size={16} />
                    <span>{editingCategory ? 'تعديل التصنيف' : 'إضافة تصنيف جديد'}</span>
                  </h3>
                  <div>
                    <label className="block text-xs font-semibold text-brand-dark/70 mb-1">اسم التصنيف *</label>
                    <input
                      type="text"
                      required
                      value={newCatName}
                      onChange={(e) => setNewCatName(e.target.value)}
                      className="w-full px-3 py-2 bg-brand-bg border border-brand-dark/10 rounded-lg text-xs focus:outline-none focus:border-brand-gold"
                      placeholder="مثال: شاورما"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-brand-dark/70 mb-1">ترتيب العرض *</label>
                    <input
                      type="number"
                      required
                      value={newCatOrder}
                      onChange={(e) => setNewCatOrder(Number(e.target.value))}
                      className="w-full px-3 py-2 bg-brand-bg border border-brand-dark/10 rounded-lg text-xs focus:outline-none focus:border-brand-gold"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-2 bg-brand-dark hover:bg-brand-gold hover:text-brand-dark text-brand-bg font-bold rounded-lg text-xs transition-colors"
                  >
                    {editingCategory ? 'تعديل' : 'حفظ التصنيف'}
                  </button>
                  {editingCategory && (
                    <button
                      type="button"
                      onClick={() => { setEditingCategory(null); setNewCatName(''); setNewCatOrder(1); }}
                      className="w-full py-2 bg-brand-card text-brand-dark rounded-lg text-xs"
                    >
                      إلغاء التعديل
                    </button>
                  )}
                </form>
              </div>

              {/* Categories list */}
              <div className="lg:col-span-2 space-y-4">
                <h3 className="text-base font-bold">التصنيفات الحالية</h3>
                <div className="grid grid-cols-1 gap-3">
                  {categories.map((cat) => (
                    <div key={cat.id} className="double-bezel-card">
                      <div className="double-bezel-card-inner p-4 flex justify-between items-center">
                        <div>
                          <h4 className="font-bold text-sm">{cat.name}</h4>
                          <span className="text-[10px] text-brand-dark/45 font-light">ترتيب العرض: {cat.displayOrder}</span>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => {
                              setEditingCategory(cat);
                              setNewCatName(cat.name);
                              setNewCatOrder(cat.displayOrder);
                            }}
                            className="p-2 bg-brand-card hover:bg-brand-gold hover:text-brand-dark text-brand-dark rounded-lg"
                          >
                            <Edit3 size={14} />
                          </button>
                          <button
                            onClick={() => {
                              updateCategory({ ...cat, isActive: !cat.isActive });
                            }}
                            className={`p-2 rounded-lg ${cat.isActive ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}
                          >
                            {cat.isActive ? 'نشط' : 'معطل'}
                          </button>
                          <button
                            onClick={() => { if (confirm('هل أنت متأكد من الحذف؟')) deleteCategory(cat.id); }}
                            className="p-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 4. REVIEWS TAB */}
          {activeTab === 'reviews' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
              
              {/* Add Review Admin Form */}
              <div className="double-bezel-card">
                <form onSubmit={handleAddReviewAdmin} className="double-bezel-card-inner p-6 space-y-4">
                  <h3 className="text-base font-bold">إضافة مراجعة كمدير</h3>
                  <div>
                    <label className="block text-xs font-semibold text-brand-dark/70 mb-1">اسم العميل *</label>
                    <input
                      type="text"
                      required
                      value={newRevName}
                      onChange={(e) => setNewRevName(e.target.value)}
                      className="w-full px-3 py-2 bg-brand-bg border border-brand-dark/10 rounded-lg text-xs"
                      placeholder="أحمد علي"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-brand-dark/70 mb-1">التقييم *</label>
                    <select
                      value={newRevRating}
                      onChange={(e) => setNewRevRating(Number(e.target.value))}
                      className="w-full px-3 py-2 bg-brand-bg border border-brand-dark/10 rounded-lg text-xs"
                    >
                      <option value="5">5 نجوم</option>
                      <option value="4">4 نجوم</option>
                      <option value="3">3 نجوم</option>
                      <option value="2">2 نجمة</option>
                      <option value="1">1 نجمة</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-brand-dark/70 mb-1">التعليق *</label>
                    <textarea
                      rows={3}
                      required
                      value={newRevComment}
                      onChange={(e) => setNewRevComment(e.target.value)}
                      className="w-full px-3 py-2 bg-brand-bg border border-brand-dark/10 rounded-lg text-xs resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-2 bg-brand-dark text-brand-bg text-xs font-bold rounded-lg hover:bg-brand-gold hover:text-brand-dark"
                  >
                    حفظ المراجعة
                  </button>
                </form>
              </div>

              {/* Reviews List */}
              <div className="lg:col-span-2 space-y-4">
                <h3 className="text-base font-bold">المراجعات الحالية</h3>
                <div className="grid grid-cols-1 gap-4">
                  {reviews.map((rev) => (
                    <div key={rev.id} className="double-bezel-card">
                      <div className="double-bezel-card-inner p-5 flex flex-col justify-between">
                        <div className="flex justify-between items-center border-b border-brand-dark/5 pb-2 mb-3">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-xs">{rev.customerName}</span>
                            <div className="flex text-brand-gold">
                              {[...Array(rev.rating)].map((_, i) => <Star key={i} size={10} className="fill-brand-gold" />)}
                            </div>
                          </div>
                          <span className="text-[9px] text-brand-dark/40">{rev.date}</span>
                        </div>
                        <p className="text-xs text-brand-dark/75 font-light">{rev.comment}</p>
                        
                        <div className="flex justify-end gap-2 border-t border-brand-dark/5 mt-4 pt-2">
                          <button
                            onClick={() => {
                              updateReview({ ...rev, isApproved: !rev.isApproved });
                            }}
                            className={`px-3 py-1 rounded text-[10px] font-bold ${
                              rev.isApproved ? 'bg-green-50 text-green-700' : 'bg-yellow-50 text-yellow-700'
                            }`}
                          >
                            {rev.isApproved ? 'معروضة بالموقع' : 'مخفية عن الموقع'}
                          </button>
                          <button
                            onClick={() => { if (confirm('حذف المراجعة نهائياً؟')) deleteReview(rev.id); }}
                            className="p-1 bg-red-50 hover:bg-red-100 text-red-600 rounded"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* 5. SETTINGS TAB */}
          {activeTab === 'settings' && (
            <div className="double-bezel-card max-w-2xl mx-auto">
              <form onSubmit={handleSettingsSubmit} className="double-bezel-card-inner p-6 space-y-4 text-xs">
                <h3 className="text-base font-bold flex items-center gap-2 mb-2">
                  <Settings size={18} />
                  <span>تعديل إعدادات المطعم العامة</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold mb-1">اسم المطعم *</label>
                    <input
                      type="text"
                      required
                      value={setGeneral.name}
                      onChange={(e) => setSetGeneral({ ...setGeneral, name: e.target.value })}
                      className="w-full p-2.5 bg-brand-bg border border-brand-dark/10 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">الفئة / التصنيف الرئيسي *</label>
                    <input
                      type="text"
                      required
                      value={setGeneral.category}
                      onChange={(e) => setSetGeneral({ ...setGeneral, category: e.target.value })}
                      className="w-full p-2.5 bg-brand-bg border border-brand-dark/10 rounded-lg"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold mb-1">الوصف العام / الشعار التسويقي *</label>
                  <textarea
                    rows={2}
                    required
                    value={setGeneral.description}
                    onChange={(e) => setSetGeneral({ ...setGeneral, description: e.target.value })}
                    className="w-full p-2.5 bg-brand-bg border border-brand-dark/10 rounded-lg resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold mb-1">رقم الهاتف *</label>
                    <input
                      type="text"
                      required
                      value={setGeneral.phone}
                      onChange={(e) => setSetGeneral({ ...setGeneral, phone: e.target.value })}
                      className="w-full p-2.5 bg-brand-bg border border-brand-dark/10 rounded-lg text-left"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">رقم الـ WhatsApp (بالرمز الدولي) *</label>
                    <input
                      type="text"
                      required
                      value={setGeneral.whatsapp}
                      onChange={(e) => setSetGeneral({ ...setGeneral, whatsapp: e.target.value })}
                      className="w-full p-2.5 bg-brand-bg border border-brand-dark/10 rounded-lg text-left"
                      placeholder="مثال: 2010XXXXXXXX"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold mb-1">العنوان بالتفصيل *</label>
                  <input
                    type="text"
                    required
                    value={setGeneral.address}
                    onChange={(e) => setSetGeneral({ ...setGeneral, address: e.target.value })}
                    className="w-full p-2.5 bg-brand-bg border border-brand-dark/10 rounded-lg"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold mb-1">أوقات العمل *</label>
                    <input
                      type="text"
                      required
                      value={setGeneral.openHours}
                      onChange={(e) => setSetGeneral({ ...setGeneral, openHours: e.target.value })}
                      className="w-full p-2.5 bg-brand-bg border border-brand-dark/10 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">الموقع الرقمي (Plus Code)</label>
                    <input
                      type="text"
                      value={setGeneral.plusCode}
                      onChange={(e) => setSetGeneral({ ...setGeneral, plusCode: e.target.value })}
                      className="w-full p-2.5 bg-brand-bg border border-brand-dark/10 rounded-lg"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold mb-1">رابط صورة الهيرو الخلفية (URL)</label>
                  <input
                    type="text"
                    value={setGeneral.heroImageUrl}
                    onChange={(e) => setSetGeneral({ ...setGeneral, heroImageUrl: e.target.value })}
                    className="w-full p-2.5 bg-brand-bg border border-brand-dark/10 rounded-lg text-left"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block font-semibold mb-1">Facebook URL</label>
                    <input
                      type="text"
                      value={setGeneral.facebookUrl || ''}
                      onChange={(e) => setSetGeneral({ ...setGeneral, facebookUrl: e.target.value })}
                      className="w-full p-2 bg-brand-bg border border-brand-dark/10 rounded text-left"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">Instagram URL</label>
                    <input
                      type="text"
                      value={setGeneral.instagramUrl || ''}
                      onChange={(e) => setSetGeneral({ ...setGeneral, instagramUrl: e.target.value })}
                      className="w-full p-2 bg-brand-bg border border-brand-dark/10 rounded text-left"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">Twitter URL</label>
                    <input
                      type="text"
                      value={setGeneral.twitterUrl || ''}
                      onChange={(e) => setSetGeneral({ ...setGeneral, twitterUrl: e.target.value })}
                      className="w-full p-2 bg-brand-bg border border-brand-dark/10 rounded text-left"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-brand-orange hover:bg-brand-orange-light text-white font-bold rounded-xl text-xs transition-colors shadow-sm"
                >
                  حفظ وتحديث الإعدادات العامة
                </button>
              </form>
            </div>
          )}

        </div>
      </main>

      <Footer />
    </>
  );
}
