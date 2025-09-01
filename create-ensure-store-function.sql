-- Función para crear o encontrar tienda de usuario (bypass RLS)
CREATE OR REPLACE FUNCTION ensure_user_store(
  p_user_id uuid,
  p_store_name text,
  p_store_description text
) RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  store_id uuid;
BEGIN
  -- Verificar si ya existe tienda para este usuario
  SELECT id INTO store_id
  FROM stores
  WHERE user_id = p_user_id
  LIMIT 1;
  
  -- Si ya existe, devolver el ID
  IF store_id IS NOT NULL THEN
    RETURN store_id;
  END IF;
  
  -- Si no existe, crear nueva tienda
  INSERT INTO stores (user_id, name, slug, description)
  VALUES (
    p_user_id,
    p_store_name,
    'tienda-' || substring(p_user_id::text from 1 for 8) || '-' || extract(epoch from now())::bigint,
    p_store_description
  )
  RETURNING id INTO store_id;
  
  RETURN store_id;
END;
$$;
