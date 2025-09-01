import { z } from 'zod'

export const storeSchema = z.object({
  name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
  slug: z.string().min(2, 'El slug debe tener al menos 2 caracteres'),
  description: z.string().optional(),
  contact_phone: z.string().optional(),
  contact_email: z.string().email('Email inválido').optional().or(z.literal('')),
  delivery_fee: z.number().min(0, 'La tarifa de delivery debe ser mayor o igual a 0'),
  accepts_delivery: z.boolean(),
  yappy_enabled: z.boolean(),
  nequi_enabled: z.boolean(),
})

export const productSchema = z.object({
  name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
  description: z.string().optional(),
  price: z.number().min(0.01, 'El precio debe ser mayor a 0'),
  stock: z.number().int().min(0, 'El stock debe ser mayor o igual a 0'),
  is_active: z.boolean(),
})

export const orderSchema = z.object({
  customer_name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
  customer_phone: z.string().min(8, 'El teléfono debe tener al menos 8 dígitos'),
  customer_email: z.string().email('Email inválido').optional().or(z.literal('')),
  delivery_method: z.enum(['pickup', 'delivery']),
  delivery_address: z.string().optional(),
  payment_method: z.enum(['paypal', 'whatsapp', 'cash']),
  notes: z.string().optional(),
})

export const authSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
})

export const registerSchema = authSchema.extend({
  confirmPassword: z.string(),
  firstName: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
  lastName: z.string().min(2, 'El apellido debe tener al menos 2 caracteres'),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Las contraseñas no coinciden',
  path: ['confirmPassword'],
})

export type StoreFormData = z.infer<typeof storeSchema>
export type ProductFormData = z.infer<typeof productSchema>
export type OrderFormData = z.infer<typeof orderSchema>
export type AuthFormData = z.infer<typeof authSchema>
export type RegisterFormData = z.infer<typeof registerSchema>
