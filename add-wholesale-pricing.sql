-- Agregar campos de precios mayoristas a la tabla products
ALTER TABLE products 
ADD COLUMN IF NOT EXISTS enable_wholesale BOOLEAN DEFAULT FALSE,
ADD COLUMN IF NOT EXISTS wholesale_prices JSONB DEFAULT NULL;

-- Crear índice para consultas rápidas de productos con mayoreo
CREATE INDEX IF NOT EXISTS idx_products_wholesale ON products(enable_wholesale) WHERE enable_wholesale = true;

-- Comentarios para documentar la estructura
COMMENT ON COLUMN products.enable_wholesale IS 'Indica si el producto tiene precios por mayor habilitados';
COMMENT ON COLUMN products.wholesale_prices IS 'Array JSON con niveles de precios: [{"min_quantity": 10, "max_quantity": 49, "price": 85.00}, {"min_quantity": 50, "max_quantity": null, "price": 75.00}]';
