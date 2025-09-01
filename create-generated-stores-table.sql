-- Crear ENUM si no existe
DO $$ BEGIN
    CREATE TYPE generation_status AS ENUM ('pending', 'generating', 'completed', 'failed');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- Crear tabla generated_stores
CREATE TABLE IF NOT EXISTS generated_stores (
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

-- Crear índices
CREATE INDEX IF NOT EXISTS idx_generated_stores_user_id ON generated_stores(user_id);
CREATE INDEX IF NOT EXISTS idx_generated_stores_store_id ON generated_stores(store_id);
CREATE INDEX IF NOT EXISTS idx_generated_stores_status ON generated_stores(status);
CREATE INDEX IF NOT EXISTS idx_generated_stores_is_active ON generated_stores(is_active);

-- Crear trigger para updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER IF NOT EXISTS update_generated_stores_updated_at 
    BEFORE UPDATE ON generated_stores
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- RLS Policies
ALTER TABLE generated_stores ENABLE ROW LEVEL SECURITY;

-- Users can view their own generated stores
CREATE POLICY IF NOT EXISTS "Users can view their own generated stores" ON generated_stores
    FOR SELECT USING (auth.uid() = user_id);

-- Users can insert their own generated stores
CREATE POLICY IF NOT EXISTS "Users can insert their own generated stores" ON generated_stores
    FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Users can update their own generated stores
CREATE POLICY IF NOT EXISTS "Users can update their own generated stores" ON generated_stores
    FOR UPDATE USING (auth.uid() = user_id);

-- Users can delete their own generated stores
CREATE POLICY IF NOT EXISTS "Users can delete their own generated stores" ON generated_stores
    FOR DELETE USING (auth.uid() = user_id);

-- Public access to active generated stores for preview
CREATE POLICY IF NOT EXISTS "Public can view active generated stores" ON generated_stores
    FOR SELECT USING (is_active = true);
