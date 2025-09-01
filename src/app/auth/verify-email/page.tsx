'use client'

import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Mail, CheckCircle, AlertCircle, ArrowLeft, RefreshCw } from 'lucide-react'
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs'
import { toast } from 'react-hot-toast'

export default function VerifyEmail() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const supabase = createClientComponentClient()
  const [email, setEmail] = useState('')
  const [isResending, setIsResending] = useState(false)
  const [verificationStatus, setVerificationStatus] = useState<'pending' | 'verified' | 'error'>('pending')

  useEffect(() => {
    // Check if user is already logged in and verified
    const checkAuth = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (user?.email_confirmed_at) {
        setVerificationStatus('verified')
        setTimeout(() => router.push('/dashboard'), 2000)
      } else if (user?.email) {
        setEmail(user.email)
      }
    }

    checkAuth()

    // Listen for auth changes (verification)
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (event === 'SIGNED_IN' && session?.user?.email_confirmed_at) {
          setVerificationStatus('verified')
          toast.success('¡Email verificado exitosamente!')
          setTimeout(() => router.push('/dashboard'), 2000)
        }
      }
    )

    return () => subscription.unsubscribe()
  }, [router, supabase])

  const handleResendEmail = async () => {
    if (!email) {
      toast.error('No se encontró el email para reenviar')
      return
    }

    setIsResending(true)
    try {
      const { error } = await supabase.auth.resend({
        type: 'signup',
        email: email
      })

      if (error) {
        toast.error(`Error al reenviar: ${error.message}`)
      } else {
        toast.success('Email de verificación reenviado')
      }
    } catch (err) {
      toast.error('Error al reenviar el email')
    } finally {
      setIsResending(false)
    }
  }

  if (verificationStatus === 'verified') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-green-900 to-gray-900 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white/10 backdrop-blur-md rounded-2xl p-8 shadow-2xl border border-white/20 text-center max-w-md w-full"
        >
          <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-6" />
          <h1 className="text-2xl font-bold text-white mb-4">
            ¡Email Verificado!
          </h1>
          <p className="text-gray-300 mb-6">
            Tu email ha sido verificado exitosamente. Serás redirigido al dashboard...
          </p>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div className="bg-green-500 h-2 rounded-full animate-pulse w-full"></div>
          </div>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/10 backdrop-blur-md rounded-2xl p-8 shadow-2xl border border-white/20"
        >
          {/* Header */}
          <div className="text-center mb-8">
            <Mail className="w-16 h-16 text-blue-400 mx-auto mb-4" />
            <h1 className="text-3xl font-bold text-white mb-2">
              Verifica tu Email
            </h1>
            <p className="text-gray-300">
              Te hemos enviado un enlace de verificación
            </p>
          </div>

          {/* Email Display */}
          {email && (
            <div className="bg-white/5 rounded-lg p-4 mb-6 border border-white/10">
              <p className="text-sm text-gray-400 mb-1">Email enviado a:</p>
              <p className="text-white font-medium">{email}</p>
            </div>
          )}

          {/* Instructions */}
          <div className="space-y-4 mb-8">
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-white text-xs font-bold">1</span>
              </div>
              <p className="text-gray-300 text-sm">
                Revisa tu bandeja de entrada y carpeta de spam
              </p>
            </div>
            
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-white text-xs font-bold">2</span>
              </div>
              <p className="text-gray-300 text-sm">
                Haz click en el enlace "Confirmar tu email"
              </p>
            </div>
            
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-white text-xs font-bold">3</span>
              </div>
              <p className="text-gray-300 text-sm">
                Serás redirigido automáticamente al dashboard
              </p>
            </div>
          </div>

          {/* Resend Button */}
          <div className="space-y-4">
            <button
              onClick={handleResendEmail}
              disabled={isResending || !email}
              className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
            >
              {isResending ? (
                <>
                  <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                  Reenviando...
                </>
              ) : (
                <>
                  <Mail className="w-4 h-4 mr-2" />
                  Reenviar Email
                </>
              )}
            </button>

            <Link
              href="/auth/login"
              className="w-full px-4 py-3 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-colors flex items-center justify-center border border-white/20"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Volver al Login
            </Link>
          </div>

          {/* Help Text */}
          <div className="mt-6 text-center">
            <p className="text-xs text-gray-400">
              ¿No recibiste el email? Revisa tu carpeta de spam o intenta reenviar
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
