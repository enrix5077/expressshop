-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create custom types
CREATE TYPE plan_type AS ENUM ('starter', 'pro', 'business');
CREATE TYPE order_status AS ENUM ('pending', 'confirmed', 'preparing', 'ready', 'delivered', 'cancelled');
CREATE TYPE payment_status AS ENUM ('pending', 'paid', 'failed');
CREATE TYPE payment_method AS ENUM ('stripe', 'yappy', 'nequi');
CREATE TYPE delivery_method AS ENUM ('pickup', 'delivery');
CREATE TYPE generation_status AS ENUM ('pending', 'generating', 'completed', 'failed');

-- Stores table
CREATE TABLE stores (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    logo_url TEXT,
    contact_phone VARCHAR(50),
    contact_email VARCHAR(255),
    description TEXT,
    delivery_fee DECIMAL(10,2) DEFAULT 0,
    accepts_delivery BOOLEAN DEFAULT false,
    stripe_account_id VARCHAR(255),
    yappy_enabled BOOLEAN DEFAULT false,
    nequi_enabled BOOLEAN DEFAULT false,
    plan plan_type DEFAULT 'starter',
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Chatbot configurations table
CREATE TABLE chatbot_configurations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    store_id UUID NOT NULL REFERENCES stores(id) ON DELETE CASCADE,
    auto_detect_products BOOLEAN DEFAULT true,
    selected_products TEXT[] DEFAULT '{}',
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    req_data JSONB DEFAULT '{}'
);

-- Products table
CREATE TABLE products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    store_id UUID NOT NULL REFERENCES stores(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL CHECK (price > 0),
    image_url TEXT,
    images JSONB DEFAULT '[]'::jsonb,
    category VARCHAR(100),
    stock INTEGER DEFAULT 0 CHECK (stock >= 0),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Orders table
CREATE TABLE orders (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    store_id UUID NOT NULL REFERENCES stores(id) ON DELETE CASCADE,
    customer_name VARCHAR(255) NOT NULL,
    customer_phone VARCHAR(50) NOT NULL,
    customer_email VARCHAR(255),
    delivery_address TEXT,
    delivery_method delivery_method NOT NULL,
    subtotal DECIMAL(10,2) NOT NULL CHECK (subtotal >= 0),
    delivery_fee DECIMAL(10,2) DEFAULT 0 CHECK (delivery_fee >= 0),
    total DECIMAL(10,2) NOT NULL CHECK (total >= 0),
    status order_status DEFAULT 'pending',
    payment_method payment_method NOT NULL,
    payment_status payment_status DEFAULT 'pending',
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Order items table
CREATE TABLE order_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    unit_price DECIMAL(10,2) NOT NULL CHECK (unit_price > 0),
    total_price DECIMAL(10,2) NOT NULL CHECK (total_price > 0),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Payments table
CREATE TABLE payments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    stripe_payment_intent_id VARCHAR(255),
    amount DECIMAL(10,2) NOT NULL CHECK (amount > 0),
    currency VARCHAR(3) DEFAULT 'USD',
    status payment_status DEFAULT 'pending',
    payment_method payment_method NOT NULL,
    metadata JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- AI Generated Stores table
CREATE TABLE generated_stores (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    store_id VARCHAR(255) NOT NULL,
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    business_info JSONB NOT NULL,
    schema JSONB NOT NULL,
    enriched_products JSONB NOT NULL,
    status generation_status DEFAULT 'pending',
    generation_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    published_at TIMESTAMP WITH TIME ZONE,
    published_url TEXT,
    is_active BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes for better performance
CREATE INDEX idx_stores_user_id ON stores(user_id);
CREATE INDEX idx_stores_slug ON stores(slug);
CREATE INDEX idx_products_store_id ON products(store_id);
CREATE INDEX idx_products_is_active ON products(is_active);
CREATE INDEX idx_orders_store_id ON orders(store_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_created_at ON orders(created_at);
CREATE INDEX idx_order_items_order_id ON order_items(order_id);
CREATE INDEX idx_order_items_product_id ON order_items(product_id);
CREATE INDEX idx_payments_order_id ON payments(order_id);
CREATE INDEX idx_payments_stripe_payment_intent_id ON payments(stripe_payment_intent_id);
CREATE INDEX idx_generated_stores_user_id ON generated_stores(user_id);
CREATE INDEX idx_generated_stores_store_id ON generated_stores(store_id);
CREATE INDEX idx_generated_stores_status ON generated_stores(status);
CREATE INDEX idx_generated_stores_is_active ON generated_stores(is_active);

-- Updated at triggers
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_stores_updated_at BEFORE UPDATE ON stores
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_products_updated_at BEFORE UPDATE ON products
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_orders_updated_at BEFORE UPDATE ON orders
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_payments_updated_at BEFORE UPDATE ON payments
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_generated_stores_updated_at BEFORE UPDATE ON generated_stores
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Row Level Security (RLS) policies
ALTER TABLE stores ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE generated_stores ENABLE ROW LEVEL SECURITY;

-- Stores policies
CREATE POLICY "Users can view their own stores" ON stores
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own stores" ON stores
    FOR INSERT WITH CHECK (auth.uid() = user_id OR auth.uid() = id);

CREATE POLICY "Users can update their own stores" ON stores
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own stores" ON stores
    FOR DELETE USING (auth.uid() = user_id);

-- Public access to stores for storefront
CREATE POLICY "Public can view active stores" ON stores
    FOR SELECT USING (true);

-- Products policies
CREATE POLICY "Store owners can manage their products" ON products
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM stores 
            WHERE stores.id = products.store_id 
            AND stores.user_id = auth.uid()
        )
    );

-- Public access to active products
CREATE POLICY "Public can view active products" ON products
    FOR SELECT USING (is_active = true);

-- Orders policies
CREATE POLICY "Store owners can view their orders" ON orders
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM stores 
            WHERE stores.id = orders.store_id 
            AND stores.user_id = auth.uid()
        )
    );

CREATE POLICY "Store owners can update their orders" ON orders
    FOR UPDATE USING (
        EXISTS (
            SELECT 1 FROM stores 
            WHERE stores.id = orders.store_id 
            AND stores.user_id = auth.uid()
        )
    );

-- Public can create orders
CREATE POLICY "Public can create orders" ON orders
    FOR INSERT WITH CHECK (true);

-- Order items policies
CREATE POLICY "Store owners can view order items" ON order_items
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM orders 
            JOIN stores ON stores.id = orders.store_id
            WHERE orders.id = order_items.order_id 
            AND stores.user_id = auth.uid()
        )
    );

-- Public can create order items
CREATE POLICY "Public can create order items" ON order_items
    FOR INSERT WITH CHECK (true);

-- Payments policies
CREATE POLICY "Store owners can view their payments" ON payments
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM orders 
            JOIN stores ON stores.id = orders.store_id
            WHERE orders.id = payments.order_id 
            AND stores.user_id = auth.uid()
        )
    );

CREATE POLICY "Store owners can update their payments" ON payments
    FOR UPDATE USING (
        EXISTS (
            SELECT 1 FROM orders 
            JOIN stores ON stores.id = orders.store_id
            WHERE orders.id = payments.order_id 
            AND stores.user_id = auth.uid()
        )
    );

-- Public can create payments
CREATE POLICY "Public can create payments" ON payments
    FOR INSERT WITH CHECK (true);

-- Generated stores policies
CREATE POLICY "Users can view their own generated stores" ON generated_stores
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own generated stores" ON generated_stores
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own generated stores" ON generated_stores
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own generated stores" ON generated_stores
    FOR DELETE USING (auth.uid() = user_id);

-- Public access to active generated stores for preview
CREATE POLICY "Public can view active generated stores" ON generated_stores
    FOR SELECT USING (is_active = true);

-- Functions for business logic
CREATE OR REPLACE FUNCTION calculate_order_total(order_id UUID)
RETURNS DECIMAL AS $$
DECLARE
    subtotal DECIMAL;
    delivery_fee DECIMAL;
    total DECIMAL;
BEGIN
    -- Calculate subtotal from order items
    SELECT COALESCE(SUM(total_price), 0) INTO subtotal
    FROM order_items
    WHERE order_items.order_id = calculate_order_total.order_id;
    
    -- Get delivery fee from order
    SELECT orders.delivery_fee INTO delivery_fee
    FROM orders
    WHERE orders.id = calculate_order_total.order_id;
    
    total := subtotal + COALESCE(delivery_fee, 0);
    
    -- Update order totals
    UPDATE orders 
    SET subtotal = calculate_order_total.subtotal,
        total = calculate_order_total.total
    WHERE id = calculate_order_total.order_id;
    
    RETURN total;
END;
$$ LANGUAGE plpgsql;

-- Function to check product stock
CREATE OR REPLACE FUNCTION check_product_stock(product_id UUID, requested_quantity INTEGER)
RETURNS BOOLEAN AS $$
DECLARE
    current_stock INTEGER;
BEGIN
    SELECT stock INTO current_stock
    FROM products
    WHERE id = product_id;
    
    RETURN current_stock >= requested_quantity;
END;
$$ LANGUAGE plpgsql;

-- Function to update product stock
CREATE OR REPLACE FUNCTION update_product_stock(product_id UUID, quantity_change INTEGER)
RETURNS VOID AS $$
BEGIN
    UPDATE products
    SET stock = stock + quantity_change,
        updated_at = NOW()
    WHERE id = product_id;
END;
$$ LANGUAGE plpgsql;
