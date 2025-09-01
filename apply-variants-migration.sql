-- Paso 1: Agregar columna variants a la tabla products
ALTER TABLE products 
ADD COLUMN IF NOT EXISTS variants JSONB DEFAULT NULL;

-- Paso 2: Crear índice para consultas rápidas  
CREATE INDEX IF NOT EXISTS idx_products_variants ON products USING gin(variants) WHERE variants IS NOT NULL;

-- Paso 3: Agregar variants al producto abrigo SOLO con Amarillo (como configuró el usuario)
UPDATE products 
SET variants = '[
  {
    "size": "S", 
    "color": "Amarillo",
    "stock": 5,
    "price_adjustment": 0,
    "color_image": "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=400&fit=crop&crop=center"
  },
  {
    "size": "M",
    "color": "Amarillo", 
    "stock": 8,
    "price_adjustment": 0,
    "color_image": "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=400&fit=crop&crop=center"
  },
  {
    "size": "L",
    "color": "Amarillo",
    "stock": 3, 
    "price_adjustment": 0,
    "color_image": "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=400&fit=crop&crop=center"
  }
]'::jsonb
WHERE LOWER(name) LIKE '%abrigo%';

-- Paso 4: Verificar que se aplicó correctamente
SELECT name, variants IS NOT NULL as tiene_variants, 
       CASE WHEN variants IS NOT NULL THEN jsonb_array_length(variants) ELSE 0 END as cantidad_variants
FROM products 
WHERE LOWER(name) LIKE '%abrigo%';
