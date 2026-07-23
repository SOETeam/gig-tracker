-- ============================================================
-- GigTracker — Phase 1 Database Schema
-- Supabase / PostgreSQL
-- ============================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================
-- 1. USERS TABLE (extends Supabase auth.users)
-- ============================================================
CREATE TABLE users (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  display_name TEXT,
  email TEXT,
  plan TEXT DEFAULT 'free' CHECK (plan IN ('free', 'pro', 'business')),
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Auto-create user profile on signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO users (id, email, display_name)
  VALUES (NEW.id, NEW.email, NEW.raw_user_meta_data->>'full_name');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- ============================================================
-- 2. PLATFORMS TABLE (pre-seeded)
-- ============================================================
CREATE TABLE platforms (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  icon TEXT NOT NULL,
  color TEXT NOT NULL,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Pre-seed platforms
INSERT INTO platforms (id, name, icon, color) VALUES
  ('uber', 'Uber', '🚗', '#000000'),
  ('doordash', 'DoorDash', '🍔', '#FF3008'),
  ('instacart', 'Instacart', '🛒', '#43B02A'),
  ('upwork', 'Upwork', '💻', '#14A800'),
  ('fiverr', 'Fiverr', '🎨', '#1DBF73'),
  ('etsy', 'Etsy', '🛍️', '#F1641E'),
  ('airbnb', 'Airbnb', '🏠', '#FF5A5F'),
  ('stripe', 'Stripe', '💳', '#635BFF'),
  ('paypal', 'PayPal', '💰', '#003087'),
  ('other', 'Other', '📋', '#6B7280');

-- ============================================================
-- 3. INCOME ENTRIES TABLE
-- ============================================================
CREATE TABLE income_entries (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  platform_id TEXT REFERENCES platforms(id) NOT NULL,
  amount DECIMAL(12,2) NOT NULL CHECK (amount > 0),
  date DATE NOT NULL,
  notes TEXT,
  category TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Indexes
CREATE INDEX idx_income_entries_user_date ON income_entries(user_id, date DESC);
CREATE INDEX idx_income_entries_platform ON income_entries(platform_id);

-- ============================================================
-- 4. EXPENSE ENTRIES TABLE
-- ============================================================
CREATE TABLE expense_entries (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  category TEXT NOT NULL,
  amount DECIMAL(12,2) NOT NULL CHECK (amount > 0),
  date DATE NOT NULL,
  notes TEXT,
  tax_deductible BOOLEAN DEFAULT true,
  receipt_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Indexes
CREATE INDEX idx_expense_entries_user_date ON expense_entries(user_id, date DESC);
CREATE INDEX idx_expense_entries_category ON expense_entries(category);

-- ============================================================
-- 5. ROW LEVEL SECURITY (RLS)
-- ============================================================

-- Users
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own profile" ON users FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON users FOR UPDATE USING (auth.uid() = id);

-- Platforms (public read)
ALTER TABLE platforms ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can view platforms" ON platforms FOR SELECT USING (true);

-- Income entries
ALTER TABLE income_entries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own income" ON income_entries FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own income" ON income_entries FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own income" ON income_entries FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own income" ON income_entries FOR DELETE USING (auth.uid() = user_id);

-- Expense entries
ALTER TABLE expense_entries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own expenses" ON expense_entries FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own expenses" ON expense_entries FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own expenses" ON expense_entries FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own expenses" ON expense_entries FOR DELETE USING (auth.uid() = user_id);

-- ============================================================
-- 6. UPDATED_AT TRIGGER
-- ============================================================
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_users_updated_at
  BEFORE UPDATE ON users
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_income_entries_updated_at
  BEFORE UPDATE ON income_entries
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_expense_entries_updated_at
  BEFORE UPDATE ON expense_entries
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();
