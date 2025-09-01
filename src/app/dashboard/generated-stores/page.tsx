'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Eye, Trash2, Calendar, ExternalLink, Zap, Plus, Edit } from 'lucide-react'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'

interface GeneratedStore {
  id: string
  store_id: string
  business_info: any
  status: string
  generation_date: string
  published_at: string | null
  is_active: boolean
}

export default function GeneratedStoresPage() {
  const [stores, setStores] = useState<GeneratedStore[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadGeneratedStores()
  }, [])

  const loadGeneratedStores = async () => {
    try {
      // Obtener el usuario actual
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        console.error('Usuario no autenticado')
        setLoading(false)
        return
      }

      // TEMPORAL: Leer de tabla stores hasta crear generated_stores
      const { data, error } = await supabase
        .from('stores')
        .select('*')
        .eq('user_id', user.id) // Filtrar por usuario actual
        .order('created_at', { ascending: false })

      if (error) throw error
      
      // Convertir formato de stores a GeneratedStore
      const convertedStores = (data || []).map(store => ({
        id: store.id,
        store_id: store.id,
        business_info: {
          name: store.name || 'Mi Tienda',
          description: store.description || 'Tienda generada por IA',
          industry: 'Tecnología',
          location: 'Online'
        },
        status: 'completed',
        generation_date: store.created_at,
        published_at: store.created_at,
        is_active: true
      }))

      setStores(convertedStores)
    } catch (error) {
      console.error('Error loading generated stores:', error)
    } finally {
      setLoading(false)
    }
  }

  const deleteStore = async (storeId: string) => {
    if (!confirm('¿Estás seguro de eliminar esta tienda generada?')) return

    try {
      const { error } = await supabase
        .from('stores')
        .delete()
        .eq('id', storeId)

      if (error) throw error
      setStores(prev => prev.filter(store => store.store_id !== storeId))
    } catch (error) {
      console.error('Error deleting store:', error)
      alert('Error al eliminar la tienda. Inténtalo de nuevo.')
    }
  }

  const toggleStoreStatus = async (storeId: string, isActive: boolean) => {
    try {
      const { error } = await supabase
        .from('stores')
        .update({
          updated_at: new Date().toISOString()
        })
        .eq('id', storeId)

      if (error) throw error
      
      setStores(prev => prev.map(store => 
        store.store_id === storeId 
          ? { ...store, is_active: !isActive, published_at: !isActive ? new Date().toISOString() : null }
          : store
      ))
    } catch (error) {
      console.error('Error toggling store status:', error)
      alert('Error al cambiar el estado de la tienda.')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 p-4 md:p-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500"></div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-900 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">
              Mis Tiendas
            </h1>
            <p className="text-gray-400">
              Gestiona todas las tiendas que has creado con nuestro Shop Creator
            </p>
          </div>
          <Link
            href="/dashboard/ai-builder"
            className="flex items-center px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-colors"
          >
            <Plus className="w-5 h-5 mr-2" />
            Nueva Tienda IA
          </Link>
        </div>

        {stores.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16"
          >
            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-12 border border-white/10">
              <Zap className="w-16 h-16 text-purple-400 mx-auto mb-6" />
              <h3 className="text-2xl font-semibold text-white mb-4">
                ¡Crea tu primera tienda con IA!
              </h3>
              <p className="text-gray-400 mb-8 max-w-md mx-auto">
                Usa nuestro Shop Creator para generar automáticamente tiendas modernas y optimizadas en minutos.
              </p>
              <Link
                href="/dashboard/ai-builder"
                className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-semibold hover:from-purple-700 hover:to-pink-700 transition-colors"
              >
                <Zap className="w-5 h-5 mr-2" />
                Generar Mi Primera Tienda
              </Link>
            </div>
          </motion.div>
        ) : (
          <div className="grid gap-6">
            {stores.map((store, index) => (
              <motion.div
                key={store.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:border-white/30 transition-all duration-300"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-4">
                      <h3 className="text-xl font-semibold text-white">
                        {store.business_info?.name || 'Tienda Sin Nombre'}
                      </h3>
                      <div className="flex items-center gap-2">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          store.status === 'completed' 
                            ? 'bg-green-500/20 text-green-400' 
                            : store.status === 'failed'
                            ? 'bg-red-500/20 text-red-400'
                            : 'bg-yellow-500/20 text-yellow-400'
                        }`}>
                          {store.status === 'completed' ? 'Completada' : 
                           store.status === 'failed' ? 'Error' : 'En Proceso'}
                        </span>
                        {store.is_active && (
                          <span className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-xs font-medium">
                            Publicada
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-400">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        Creada: {new Date(store.generation_date).toLocaleDateString('es-ES')}
                      </div>
                      {store.published_at && (
                        <div className="flex items-center gap-2">
                          <ExternalLink className="w-4 h-4" />
                          Publicada: {new Date(store.published_at).toLocaleDateString('es-ES')}
                        </div>
                      )}
                      <div>
                        <span className="font-medium">Industria:</span> {store.business_info?.industry || 'No especificada'}
                      </div>
                      <div>
                        <span className="font-medium">Ubicación:</span> {store.business_info?.location || 'No especificada'}
                      </div>
                    </div>

                    {store.business_info?.description && (
                      <p className="text-gray-300 mt-3 text-sm line-clamp-2">
                        {store.business_info.description}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-3 ml-6">
                    <Link
                      href={`/preview/${store.store_id}?edit=true`}
                      target="_blank"
                      className="flex items-center px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
                    >
                      <Edit className="w-4 h-4 mr-2" />
                      Personalizar
                    </Link>

                    <Link
                      href={`/preview/${store.store_id}`}
                      target="_blank"
                      className="flex items-center px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      Preview
                    </Link>

                    <button
                      onClick={() => toggleStoreStatus(store.store_id, store.is_active)}
                      className={`flex items-center px-4 py-2 rounded-lg transition-colors ${
                        store.is_active
                          ? 'bg-gray-600 hover:bg-gray-700 text-white'
                          : 'bg-blue-600 hover:bg-blue-700 text-white'
                      }`}
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      {store.is_active ? 'Despublicar' : 'Publicar'}
                    </button>

                    <button
                      onClick={() => deleteStore(store.store_id)}
                      className="flex items-center px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4 mr-2" />
                      Eliminar
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
