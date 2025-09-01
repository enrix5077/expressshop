-- Agregar columnas faltantes a la tabla chatbot_configurations
-- Ejecutar este script en Supabase SQL Editor

ALTER TABLE chatbot_configurations 
ADD COLUMN IF NOT EXISTS auto_detect_products BOOLEAN DEFAULT true;

ALTER TABLE chatbot_configurations 
ADD COLUMN IF NOT EXISTS selected_products TEXT[] DEFAULT '{}';

ALTER TABLE chatbot_configurations 
ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW();

-- Actualizar registros existentes
UPDATE chatbot_configurations 
SET 
  auto_detect_products = true,
  selected_products = '{}',
  updated_at = NOW()
WHERE auto_detect_products IS NULL;

-- Verificar la estructura actualizada
SELECT column_name, data_type, is_nullable, column_default 
FROM information_schema.columns 
WHERE table_name = 'chatbot_configurations' 
ORDER BY ordinal_position;
