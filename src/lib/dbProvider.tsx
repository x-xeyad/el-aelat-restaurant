'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, Category, Order, Review, RestaurantSettings, OrderStatus } from '../types/restaurant';
import { INITIAL_CATEGORIES, INITIAL_PRODUCTS, INITIAL_REVIEWS, INITIAL_SETTINGS, MOCK_GALLERY } from './mockData';
import { supabase } from './supabaseClient';

interface DbContextType {
  settings: RestaurantSettings;
  categories: Category[];
  products: Product[];
  orders: Order[];
  reviews: Review[];
  gallery: typeof MOCK_GALLERY;
  updateSettings: (newSettings: RestaurantSettings) => Promise<void>;
  // Category CRUD
  addCategory: (category: Omit<Category, 'id'>) => Promise<void>;
  updateCategory: (category: Category) => Promise<void>;
  deleteCategory: (id: string) => Promise<void>;
  // Product CRUD
  addProduct: (product: Omit<Product, 'id'>) => Promise<void>;
  updateProduct: (product: Product) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
  // Order Operations
  addOrder: (order: Omit<Order, 'id' | 'createdAt' | 'status'>) => Promise<Order>;
  updateOrderStatus: (id: string, status: OrderStatus) => Promise<void>;
  deleteOrder: (id: string) => Promise<void>;
  // Review CRUD
  addReview: (review: Omit<Review, 'id' | 'date' | 'isApproved'>) => Promise<void>;
  updateReview: (review: Review) => Promise<void>;
  deleteReview: (id: string) => Promise<void>;
}

const DbContext = createContext<DbContextType | undefined>(undefined);

export const DbProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<RestaurantSettings>(INITIAL_SETTINGS);
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [gallery, setGallery] = useState<typeof MOCK_GALLERY>(MOCK_GALLERY);

  // Initialize and load data
  useEffect(() => {
    const loadData = async () => {
      if (supabase) {
        try {
          // 1. Load Settings
          const { data: settingsData } = await supabase
            .from('settings')
            .select('*')
            .single();
          if (settingsData) {
            setSettings({
              name: settingsData.name,
              description: settingsData.description,
              category: settingsData.category,
              phone: settingsData.phone,
              whatsapp: settingsData.whatsapp,
              address: settingsData.address,
              rating: Number(settingsData.rating),
              reviewsCount: Number(settingsData.reviews_count),
              openHours: settingsData.open_hours,
              plusCode: settingsData.plus_code,
              facebookUrl: settingsData.facebook_url,
              instagramUrl: settingsData.instagram_url,
              twitterUrl: settingsData.twitter_url,
              heroImageUrl: settingsData.hero_image_url,
              logoUrl: settingsData.logo_url
            });
          }

          // 2. Load Categories
          const { data: categoriesData } = await supabase
            .from('categories')
            .select('*')
            .order('display_order', { ascending: true });
          if (categoriesData) {
            setCategories(categoriesData.map(c => ({
              id: c.id,
              name: c.name,
              displayOrder: c.display_order,
              isActive: c.is_active
            })));
          }

          // 3. Load Products
          const { data: productsData } = await supabase
            .from('products')
            .select('*');
          if (productsData) {
            setProducts(productsData.map(p => ({
              id: p.id,
              name: p.name,
              description: p.description,
              price: Number(p.price),
              prices: p.prices || undefined,
              image: p.image,
              categoryId: p.category_id,
              isFeatured: p.is_featured,
              isHidden: p.is_hidden
            })));
          }

          // 4. Load Orders
          const { data: ordersData } = await supabase
            .from('orders')
            .select('*, order_items(*)')
            .order('created_at', { ascending: false });
          if (ordersData) {
            setOrders(ordersData.map(o => ({
              id: o.id,
              customerName: o.customer_name,
              customerPhone: o.customer_phone,
              customerAddress: o.customer_address,
              total: Number(o.total),
              orderType: o.order_type,
              status: o.status,
              createdAt: o.created_at,
              items: o.order_items.map((oi: any) => ({
                productId: oi.product_id,
                productName: oi.product_name,
                quantity: oi.quantity,
                price: Number(oi.price),
                sizeName: oi.size_name || undefined
              }))
            })));
          }

          // 5. Load Reviews
          const { data: reviewsData } = await supabase
            .from('reviews')
            .select('*')
            .order('date', { ascending: false });
          if (reviewsData) {
            setReviews(reviewsData.map(r => ({
              id: r.id,
              customerName: r.customer_name,
              rating: r.rating,
              comment: r.comment,
              date: r.date,
              isApproved: r.is_approved
            })));
          }
          return; // Skip localStorage if supabase is loaded
        } catch (e) {
          console.error("Supabase load failed, falling back to LocalStorage", e);
        }
      }

      // Fallback LocalStorage Load
      const getOrSeed = <T,>(key: string, initialData: T): T => {
        const stored = localStorage.getItem(key);
        if (stored) {
          try {
            return JSON.parse(stored);
          } catch (e) {
            console.error("Failed to parse LocalStorage key", key, e);
          }
        }
        localStorage.setItem(key, JSON.stringify(initialData));
        return initialData;
      };

      setSettings(getOrSeed('aelat_settings', INITIAL_SETTINGS));
      setCategories(getOrSeed('aelat_categories', INITIAL_CATEGORIES));
      setProducts(getOrSeed('aelat_products', INITIAL_PRODUCTS));
      setOrders(getOrSeed('aelat_orders', []));
      setReviews(getOrSeed('aelat_reviews', INITIAL_REVIEWS));
      setGallery(getOrSeed('aelat_gallery', MOCK_GALLERY));
    };

    loadData();
  }, []);

  const saveToStorage = (key: string, data: any) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(key, JSON.stringify(data));
    }
  };

  const updateSettings = async (newSettings: RestaurantSettings) => {
    setSettings(newSettings);
    saveToStorage('aelat_settings', newSettings);
    if (supabase) {
      await supabase
        .from('settings')
        .update({
          name: newSettings.name,
          description: newSettings.description,
          category: newSettings.category,
          phone: newSettings.phone,
          whatsapp: newSettings.whatsapp,
          address: newSettings.address,
          rating: newSettings.rating,
          reviews_count: newSettings.reviewsCount,
          open_hours: newSettings.openHours,
          plus_code: newSettings.plusCode,
          facebook_url: newSettings.facebookUrl,
          instagram_url: newSettings.instagramUrl,
          twitter_url: newSettings.twitterUrl,
          hero_image_url: newSettings.heroImageUrl,
          logo_url: newSettings.logoUrl
        })
        .eq('id', 'main_settings');
    }
  };

  // Category CRUD
  const addCategory = async (category: Omit<Category, 'id'>) => {
    const newId = `cat-${Date.now()}`;
    const newCat = { ...category, id: newId };
    const updated = [...categories, newCat].sort((a, b) => a.displayOrder - b.displayOrder);
    setCategories(updated);
    saveToStorage('aelat_categories', updated);

    if (supabase) {
      await supabase.from('categories').insert({
        id: newId,
        name: category.name,
        display_order: category.displayOrder,
        is_active: category.isActive
      });
    }
  };

  const updateCategory = async (updatedCat: Category) => {
    const updated = categories
      .map(c => c.id === updatedCat.id ? updatedCat : c)
      .sort((a, b) => a.displayOrder - b.displayOrder);
    setCategories(updated);
    saveToStorage('aelat_categories', updated);

    if (supabase) {
      await supabase.from('categories').update({
        name: updatedCat.name,
        display_order: updatedCat.displayOrder,
        is_active: updatedCat.isActive
      }).eq('id', updatedCat.id);
    }
  };

  const deleteCategory = async (id: string) => {
    const updated = categories.filter(c => c.id !== id);
    setCategories(updated);
    saveToStorage('aelat_categories', updated);

    if (supabase) {
      await supabase.from('categories').delete().eq('id', id);
    }
  };

  // Product CRUD
  const addProduct = async (product: Omit<Product, 'id'>) => {
    const newId = `prod-${Date.now()}`;
    const newProduct = { ...product, id: newId };
    const updated = [...products, newProduct];
    setProducts(updated);
    saveToStorage('aelat_products', updated);

    if (supabase) {
      await supabase.from('products').insert({
        id: newId,
        name: product.name,
        description: product.description,
        price: product.price,
        prices: product.prices,
        image: product.image,
        category_id: product.categoryId,
        is_featured: product.isFeatured,
        is_hidden: product.isHidden
      });
    }
  };

  const updateProduct = async (updatedProduct: Product) => {
    const updated = products.map(p => p.id === updatedProduct.id ? updatedProduct : p);
    setProducts(updated);
    saveToStorage('aelat_products', updated);

    if (supabase) {
      await supabase.from('products').update({
        name: updatedProduct.name,
        description: updatedProduct.description,
        price: updatedProduct.price,
        prices: updatedProduct.prices,
        image: updatedProduct.image,
        category_id: updatedProduct.categoryId,
        is_featured: updatedProduct.isFeatured,
        is_hidden: updatedProduct.isHidden
      }).eq('id', updatedProduct.id);
    }
  };

  const deleteProduct = async (id: string) => {
    const updated = products.filter(p => p.id !== id);
    setProducts(updated);
    saveToStorage('aelat_products', updated);

    if (supabase) {
      await supabase.from('products').delete().eq('id', id);
    }
  };

  // Order operations
  const addOrder = async (orderData: Omit<Order, 'id' | 'createdAt' | 'status'>) => {
    const orderId = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;
    const createdAt = new Date().toISOString();
    const newOrder: Order = {
      ...orderData,
      id: orderId,
      createdAt,
      status: 'new'
    };
    const updated = [newOrder, ...orders];
    setOrders(updated);
    saveToStorage('aelat_orders', updated);

    if (supabase) {
      // 1. Insert order header
      await supabase.from('orders').insert({
        id: orderId,
        customer_name: orderData.customerName,
        customer_phone: orderData.customerPhone,
        customer_address: orderData.customerAddress,
        total: orderData.total,
        order_type: orderData.orderType,
        status: 'new',
        created_at: createdAt
      });

      // 2. Insert items
      const itemsToInsert = orderData.items.map(item => ({
        order_id: orderId,
        product_id: item.productId,
        product_name: item.productName,
        quantity: item.quantity,
        price: item.price,
        size_name: item.sizeName
      }));
      await supabase.from('order_items').insert(itemsToInsert);
    }

    return newOrder;
  };

  const updateOrderStatus = async (id: string, status: OrderStatus) => {
    const updated = orders.map(o => o.id === id ? { ...o, status } : o);
    setOrders(updated);
    saveToStorage('aelat_orders', updated);

    if (supabase) {
      await supabase.from('orders').update({ status }).eq('id', id);
    }
  };

  const deleteOrder = async (id: string) => {
    const updated = orders.filter(o => o.id !== id);
    setOrders(updated);
    saveToStorage('aelat_orders', updated);

    if (supabase) {
      await supabase.from('orders').delete().eq('id', id);
    }
  };

  // Review CRUD
  const addReview = async (reviewData: Omit<Review, 'id' | 'date' | 'isApproved'>) => {
    const newId = `rev-${Date.now()}`;
    const dateStr = new Date().toISOString().split('T')[0];
    const newReview: Review = {
      ...reviewData,
      id: newId,
      date: dateStr,
      isApproved: true
    };
    const updated = [newReview, ...reviews];
    setReviews(updated);
    saveToStorage('aelat_reviews', updated);

    if (supabase) {
      await supabase.from('reviews').insert({
        id: newId,
        customer_name: reviewData.customerName,
        rating: reviewData.rating,
        comment: reviewData.comment,
        date: dateStr,
        is_approved: true
      });
    }
  };

  const updateReview = async (updatedReview: Review) => {
    const updated = reviews.map(r => r.id === updatedReview.id ? updatedReview : r);
    setReviews(updated);
    saveToStorage('aelat_reviews', updated);

    if (supabase) {
      await supabase.from('reviews').update({
        customer_name: updatedReview.customerName,
        rating: updatedReview.rating,
        comment: updatedReview.comment,
        is_approved: updatedReview.isApproved
      }).eq('id', updatedReview.id);
    }
  };

  const deleteReview = async (id: string) => {
    const updated = reviews.filter(r => r.id !== id);
    setReviews(updated);
    saveToStorage('aelat_reviews', updated);

    if (supabase) {
      await supabase.from('reviews').delete().eq('id', id);
    }
  };

  return (
    <DbContext.Provider value={{
      settings,
      categories,
      products,
      orders,
      reviews,
      gallery,
      updateSettings,
      addCategory,
      updateCategory,
      deleteCategory,
      addProduct,
      updateProduct,
      deleteProduct,
      addOrder,
      updateOrderStatus,
      deleteOrder,
      addReview,
      updateReview,
      deleteReview
    }}>
      {children}
    </DbContext.Provider>
  );
};

export const useDb = () => {
  const context = useContext(DbContext);
  if (context === undefined) {
    throw new Error('useDb must be used within a DbProvider');
  }
  return context;
};
