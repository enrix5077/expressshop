-- Agregar columna de variantes a productos
ALTER TABLE products 
ADD COLUMN variants JSONB DEFAULT NULL;

-- Comentario sobre la estructura esperada:
-- {
--   "enabled": true,
--   "options": [
--     {"size": "M", "color": "Rojo", "stock": 5, "price_adjustment": 0, "image_url": "..."},
--     {"size": "L", "color": "Azul", "stock": 3, "price_adjustment": 5, "image_url": "..."}
--   ]
-- }

-- Crear índice para consultas rápidas
CREATE INDEX idx_products_variants ON products USING gin(variants) WHERE variants IS NOT NULL;
