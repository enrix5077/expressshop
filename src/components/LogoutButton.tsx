'use client'

import { createSupabaseClient } from '@/lib/supabase'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'

interface LogoutButtonProps {
  className?: string
  children?: React.ReactNode
}

export default function LogoutButton({ className = '', children }: LogoutButtonProps) {
  const supabase = createSupabaseClient()
  const router = useRouter()

  const handleLogout = async () => {
    try {
      const { error } = await supabase.auth.signOut()
      
      if (error) {
        toast.error('Error al cerrar sesión')
        console.error('Logout error:', error)
        return
      }

      toast.success('Sesión cerrada correctamente')
      router.push('/')
    } catch (err) {
      console.error('Logout error:', err)
      toast.error('Error al cerrar sesión')
    }
  }

  return (
    <button 
      onClick={handleLogout}
      className={className}
    >
      {children || 'Cerrar Sesión'}
    </button>
  )
}
