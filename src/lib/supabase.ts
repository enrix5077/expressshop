import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://avzxbuzmushsejdrfecx.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF2enhidXptdXNoc2VqZHJmZWN4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU1Mzg4MzYsImV4cCI6MjA3MTExNDgzNn0.kXrAXFl3VsU2gw5Y5IxscZj7hpWcjbWEKVEFeqoFyrU'

// Client-side Supabase client
export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Client component client
export const createSupabaseClient = () => createClient(supabaseUrl, supabaseAnonKey)

// Admin client (server-side only) - solo para APIs de servidor
const getSupabaseAdmin = () => {
  if (typeof window !== 'undefined') {
    throw new Error('supabaseAdmin should not be used on the client side')
  }
  
  return createClient(
    supabaseUrl,
    process.env.SUPABASE_SERVICE_ROLE_KEY || '',
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false
      }
    }
  )
}

export const supabaseAdmin = typeof window === 'undefined' ? getSupabaseAdmin() : null

export type Database = {
  public: {
    Tables: {
      stores: {
        Row: {
          id: string
          user_id: string
          name: string
          slug: string
          logo_url: string | null
          contact_phone: string | null
          contact_email: string | null
          description: string | null
          delivery_fee: number
          accepts_delivery: boolean
          payoneer_account_id: string | null
          yappy_enabled: boolean
          nequi_enabled: boolean
          plan: 'starter' | 'pro'
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          name: string
          slug: string
          logo_url?: string | null
          contact_phone?: string | null
          contact_email?: string | null
          description?: string | null
          delivery_fee?: number
          accepts_delivery?: boolean
          payoneer_account_id?: string | null
          yappy_enabled?: boolean
          nequi_enabled?: boolean
          plan?: 'starter' | 'pro'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          name?: string
          slug?: string
          logo_url?: string | null
          contact_phone?: string | null
          contact_email?: string | null
          description?: string | null
          delivery_fee?: number
          accepts_delivery?: boolean
          payoneer_account_id?: string | null
          yappy_enabled?: boolean
          nequi_enabled?: boolean
          plan?: 'starter' | 'pro'
          created_at?: string
          updated_at?: string
        }
      }
      products: {
        Row: {
          id: string
          store_id: string
          name: string
          description: string | null
          price: number
          image_url: string | null
          stock: number
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          store_id: string
          name: string
          description?: string | null
          price: number
          image_url?: string | null
          stock?: number
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          store_id?: string
          name?: string
          description?: string | null
          price?: number
          image_url?: string | null
          stock?: number
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      orders: {
        Row: {
          id: string
          store_id: string
          customer_name: string
          customer_phone: string
          customer_email: string | null
          delivery_address: string | null
          delivery_method: 'pickup' | 'delivery'
          subtotal: number
          delivery_fee: number
          total: number
          status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'delivered' | 'cancelled'
          payment_method: 'paypal' | 'whatsapp' | 'cash'
          payment_status: 'pending' | 'paid' | 'failed'
          notes: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          store_id: string
          customer_name: string
          customer_phone: string
          customer_email?: string | null
          delivery_address?: string | null
          delivery_method: 'pickup' | 'delivery'
          subtotal: number
          delivery_fee?: number
          total: number
          status?: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'delivered' | 'cancelled'
          payment_method: 'paypal' | 'whatsapp' | 'cash'
          payment_status?: 'pending' | 'paid' | 'failed'
          notes?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          store_id?: string
          customer_name?: string
          customer_phone?: string
          customer_email?: string | null
          delivery_address?: string | null
          delivery_method?: 'pickup' | 'delivery'
          subtotal?: number
          delivery_fee?: number
          total?: number
          status?: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'delivered' | 'cancelled'
          payment_method?: 'paypal' | 'whatsapp' | 'cash'
          payment_status?: 'pending' | 'paid' | 'failed'
          notes?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      order_items: {
        Row: {
          id: string
          order_id: string
          product_id: string
          quantity: number
          unit_price: number
          total_price: number
          created_at: string
        }
        Insert: {
          id?: string
          order_id: string
          product_id: string
          quantity: number
          unit_price: number
          total_price: number
          created_at?: string
        }
        Update: {
          id?: string
          order_id?: string
          product_id?: string
          quantity?: number
          unit_price?: number
          total_price?: number
          created_at?: string
        }
      }
      payments: {
        Row: {
          id: string
          order_id: string
          payoneer_payment_id: string | null
          amount: number
          currency: string
          status: 'pending' | 'succeeded' | 'failed' | 'cancelled'
          payment_method: 'paypal' | 'whatsapp' | 'cash'
          metadata: any | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          order_id: string
          payoneer_payment_id?: string | null
          amount: number
          currency?: string
          status?: 'pending' | 'succeeded' | 'failed' | 'cancelled'
          payment_method: 'paypal' | 'whatsapp' | 'cash'
          metadata?: any | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          order_id?: string
          payoneer_payment_id?: string | null
          amount?: number
          currency?: string
          status?: 'pending' | 'succeeded' | 'failed' | 'cancelled'
          payment_method?: 'paypal' | 'whatsapp' | 'cash'
          metadata?: any | null
          created_at?: string
          updated_at?: string
        }
      }
    }
  }
}
