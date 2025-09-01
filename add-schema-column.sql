-- Agregar columna schema JSONB a tabla stores para configuración de chatbot
ALTER TABLE stores ADD COLUMN schema JSONB DEFAULT '{}'::jsonb;

-- Agregar índice para mejor rendimiento en búsquedas de schema
CREATE INDEX idx_stores_schema ON stores USING GIN (schema);

-- Comentario para documentar el propósito
COMMENT ON COLUMN stores.schema IS 'Configuración JSON de la tienda, incluyendo chatbot y personalizaciones';
