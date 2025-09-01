-- Eliminar temporalmente la foreign key constraint para desarrollo
ALTER TABLE generated_stores DROP CONSTRAINT IF EXISTS generated_stores_user_id_fkey;

-- Recrear la tabla sin foreign key para desarrollo
ALTER TABLE generated_stores ALTER COLUMN user_id DROP NOT NULL;
