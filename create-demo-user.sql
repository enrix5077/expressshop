-- Crear usuario demo en auth.users para desarrollo
INSERT INTO auth.users (
  id,
  email, 
  encrypted_password,
  email_confirmed_at,
  created_at,
  updated_at,
  role,
  aud,
  confirmation_token,
  email_confirm_token_sent_at,
  recovery_token,
  recovery_sent_at
) VALUES (
  '00000000-0000-4000-8000-000000000000',
  'usuario@demo.com',
  '$2a$10$demo.hash.for.development.only.password',
  NOW(),
  NOW(), 
  NOW(),
  'authenticated',
  'authenticated',
  '',
  NOW(),
  '',
  NOW()
) ON CONFLICT (id) DO NOTHING;
