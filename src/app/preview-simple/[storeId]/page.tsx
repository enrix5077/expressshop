'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { ArrowLeft, ExternalLink, Edit } from 'lucide-react'
import Link from 'next/link'

interface SimpleStore {
  id: string
  store_name: string
  business_type: string
  html_content: string
  created_at: string
  is_active: boolean
  products_count: number
}

export default function SimpleStorePreview() {
  const params = useParams()
  const storeId = params.storeId as string
  const [store, setStore] = useState<SimpleStore | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchStore = async () => {
      try {
        const { data, error } = await (await import('@/lib/supabase')).supabase
          .from('generated_stores')
          .select('*')
          .eq('id', storeId)
          .eq('is_active', true)
          .single()

        if (error) throw error
        if (!data) throw new Error('Tienda no encontrada')

        setStore(data)
      } catch (err: any) {
        setError(err.message || 'Error cargando tienda')
      } finally {
        setLoading(false)
      }
    }

    if (storeId) {
      fetchStore()
    }
  }, [storeId])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto mb-4"></div>
          <p className="text-white">Cargando vista previa...</p>
        </div>
      </div>
    )
  }

  if (error || !store) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center text-white">
          <h2 className="text-2xl font-bold mb-4">Tienda no encontrada</h2>
          <p className="text-gray-400 mb-6">{error}</p>
          <Link href="/dashboard/ai-builder" className="bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-lg">
            Volver al Shop Creator
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Control Bar */}
      <div className="bg-gray-900 text-white p-4 flex items-center justify-between shadow-lg">
        <div className="flex items-center space-x-4">
          <Link 
            href="/dashboard/ai-builder"
            className="flex items-center text-gray-300 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Volver al Editor
          </Link>
          <div className="w-px h-6 bg-gray-600"></div>
          <div>
            <h1 className="font-semibold">{store.store_name}</h1>
            <p className="text-sm text-gray-400">
              {store.business_type} • {store.products_count} productos
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <div className="flex items-center text-green-400 text-sm">
            <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
            Vista Previa GPT-5-mini
          </div>
          
          <button
            onClick={() => window.open(`/preview-simple/${storeId}/fullscreen`, '_blank')}
            className="flex items-center bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg text-sm transition-colors"
          >
            <ExternalLink className="w-4 h-4 mr-2" />
            Pantalla Completa
          </button>
        </div>
      </div>

      {/* Preview Frame */}
      <div className="p-6">
        <div className="bg-white rounded-lg shadow-xl overflow-hidden border-2 border-gray-200">
          <div className="bg-gray-50 px-4 py-3 border-b border-gray-200 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-red-400 rounded-full"></div>
              <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
              <div className="w-3 h-3 bg-green-400 rounded-full"></div>
            </div>
            <div className="text-sm text-gray-600 font-mono">
              {store.store_name.toLowerCase().replace(/\s+/g, '')}.com
            </div>
            <div className="w-20"></div>
          </div>
          
          {/* HTML Content */}
          <div 
            className="w-full"
            style={{ height: 'calc(100vh - 200px)' }}
          >
            <iframe
              srcDoc={store.html_content}
              className="w-full h-full border-0"
              title={`Vista previa de ${store.store_name}`}
              sandbox="allow-scripts allow-same-origin"
            />
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="px-6 pb-6">
        <div className="bg-white rounded-lg p-4 shadow border border-gray-200">
          <div className="flex items-center justify-between text-sm text-gray-600">
            <span>Generado con GPT-5-mini el {new Date(store.created_at).toLocaleDateString()}</span>
            <span>{store.html_content.length.toLocaleString()} caracteres de código</span>
          </div>
        </div>
      </div>
    </div>
  )
}
