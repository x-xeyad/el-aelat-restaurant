-- SUPABASE DATABASE SCHEMA FOR EL-AELAT RESTAURANT
-- Copy and paste this into the Supabase SQL Editor to create all tables and setup security policies.

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. CATEGORIES TABLE
CREATE TABLE categories (
  id TEXT PRIMARY KEY DEFAULT 'cat-' || md5(random()::text),
  name TEXT NOT NULL,
  display_order INT DEFAULT 1,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 3. PRODUCTS TABLE
CREATE TABLE products (
  id TEXT PRIMARY KEY DEFAULT 'prod-' || md5(random()::text),
  name TEXT NOT NULL,
  description TEXT,
  price NUMERIC NOT NULL DEFAULT 0,
  prices JSONB, -- For variant pricing structures (e.g. M, L, S, crepe, kaiser)
  image TEXT NOT NULL,
  category_id TEXT REFERENCES categories(id) ON DELETE SET NULL,
  is_featured BOOLEAN DEFAULT FALSE,
  is_hidden BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 4. ORDERS TABLE
CREATE TABLE orders (
  id TEXT PRIMARY KEY DEFAULT 'ORD-' || floor(random() * 9000 + 1000)::text,
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  customer_address TEXT NOT NULL,
  total NUMERIC NOT NULL DEFAULT 0,
  order_type TEXT NOT NULL CHECK (order_type IN ('delivery', 'takeaway', 'dine_in')),
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'preparing', 'ready', 'delivering', 'completed', 'cancelled')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 5. ORDER ITEMS TABLE
CREATE TABLE order_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id TEXT REFERENCES orders(id) ON DELETE CASCADE,
  product_id TEXT REFERENCES products(id) ON DELETE SET NULL,
  product_name TEXT NOT NULL,
  quantity INT NOT NULL CHECK (quantity > 0),
  price NUMERIC NOT NULL,
  size_name TEXT -- e.g. "كبير (L)", "وسط (M)"
);

-- 6. REVIEWS TABLE
CREATE TABLE reviews (
  id TEXT PRIMARY KEY DEFAULT 'rev-' || md5(random()::text),
  customer_name TEXT NOT NULL,
  rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment TEXT NOT NULL,
  date TEXT NOT NULL,
  is_approved BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 7. SETTINGS TABLE
CREATE TABLE settings (
  id TEXT PRIMARY KEY DEFAULT 'main_settings',
  name TEXT NOT NULL DEFAULT 'مطعم العائلات',
  description TEXT,
  category TEXT,
  phone TEXT,
  whatsapp TEXT,
  address TEXT,
  rating NUMERIC DEFAULT 4.0,
  reviews_count INT DEFAULT 1914,
  open_hours TEXT,
  plus_code TEXT,
  facebook_url TEXT,
  instagram_url TEXT,
  twitter_url TEXT,
  hero_image_url TEXT,
  logo_url TEXT,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Seed initial settings row
INSERT INTO settings (id, name, description, category, phone, whatsapp, address, rating, reviews_count, open_hours, plus_code, facebook_url, instagram_url, twitter_url, hero_image_url)
VALUES (
  'main_settings',
  'مطعم العائلات',
  'أكلات مصرية وشاورما وفلافل بطعم تحبه العائلة. الطعم المصري الأصيل... على أصوله.',
  'مطعم فلافل ومأكولات مصرية',
  '02 25327037',
  '20225327037',
  '14 سمير سيد أحمد، المنيل الغربي، قسم مصر القديمة، محافظة القاهرة',
  4.0,
  1914,
  'مفتوح على مدار الساعة (24/7)',
  '26CG+93 قسم مصر القديمة',
  'https://facebook.com',
  'https://instagram.com',
  'https://twitter.com',
  'https://images.unsplash.com/photo-1541518763669-27fef04b14ea?auto=format&fit=crop&w=1200&q=80'
) ON CONFLICT (id) DO NOTHING;

-- 8. ROW LEVEL SECURITY (RLS) POLICIES
-- Enable RLS on all tables
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE settings ENABLE ROW LEVEL SECURITY;

-- Categories policies
CREATE POLICY "Allow public read-only categories" ON categories FOR SELECT USING (true);
CREATE POLICY "Allow authenticated full write categories" ON categories FOR ALL TO authenticated USING (true);

-- Products policies
CREATE POLICY "Allow public read-only products" ON products FOR SELECT USING (is_hidden = false);
CREATE POLICY "Allow authenticated full write products" ON products FOR ALL TO authenticated USING (true);

-- Orders policies
CREATE POLICY "Allow public create orders" ON orders FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow authenticated read and edit orders" ON orders FOR ALL TO authenticated USING (true);

-- Order Items policies
CREATE POLICY "Allow public create order_items" ON order_items FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow authenticated read and edit order_items" ON order_items FOR ALL TO authenticated USING (true);

-- Reviews policies
CREATE POLICY "Allow public select reviews" ON reviews FOR SELECT USING (is_approved = true);
CREATE POLICY "Allow public insert reviews" ON reviews FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow authenticated full write reviews" ON reviews FOR ALL TO authenticated USING (true);

-- Settings policies
CREATE POLICY "Allow public read settings" ON settings FOR SELECT USING (true);
CREATE POLICY "Allow authenticated update settings" ON settings FOR UPDATE TO authenticated USING (true);
