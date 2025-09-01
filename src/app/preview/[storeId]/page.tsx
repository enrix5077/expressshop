'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { TemplateRenderer } from '@/components/store-renderers/TemplateRenderer'
import AIStoreEditor from '@/components/AIStoreEditor'

interface GeneratedStore {
  id: string
  store_id: string
  business_info: any
  schema: any
  enriched_products: any[]
  status: string
  is_active: boolean
}

export default function StorePreview() {
  const params = useParams()
  const storeId = params.storeId as string
  
  const [store, setStore] = useState<GeneratedStore | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [liveText, setLiveText] = useState<Record<string, string>>({})
  const [showAIEditor, setShowAIEditor] = useState(false)

  useEffect(() => {
    const fetchStore = async () => {
      try {
        setLoading(true)
        
        // Try generated stores API first
        let response = await fetch(`/api/generated-stores/${storeId}`)
        let data = null
        
        if (response.ok) {
          data = await response.json()
          console.log('✅ Store loaded from generated stores API:', data)
          // API returns store data directly, not wrapped in success object
          if (data && data.id) {
            setStore(data)
            setError('')
          } else {
            setError('Tienda no encontrada')
          }
        } else {
          // Fallback to memory store
          response = await fetch(`/api/store-preview/${storeId}`)
          if (response.ok) {
            data = await response.json()
            console.log('✅ Store loaded from memory store API:', data)
            if (data && data.success) {
              setStore(data.store)
              setError('')
            } else {
              setError('Tienda no encontrada')
            }
          } else {
            setError('Tienda no encontrada')
          }
        }
      } catch (err) {
        console.error('❌ Error loading store:', err)
        setError('Error cargando la tienda')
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
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Cargando tienda única...</h2>
          <p className="text-gray-600">Preparando tu experiencia personalizada</p>
        </div>
      </div>
    )
  }

  if (error || !store) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="text-6xl mb-4">🏪</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Tienda no encontrada</h2>
          <p className="text-gray-600 mb-6">{error || 'La tienda que buscas no existe'}</p>
          <Link href="/dashboard/ai-builder" className="text-blue-600 hover:text-blue-700 font-medium">
            ← Volver al Shop Creator
          </Link>
        </div>
      </div>
    )
  }

  // Render with TemplateRenderer + AI Editor + Navigation
  return (
    <div className="relative">
      {/* 🚀 BOTÓN CENTRADO PARA VOLVER AL DASHBOARD */}
      <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-[9999]">
        <Link 
          href="/dashboard/ai-builder"
          className="inline-flex items-center px-6 py-3 bg-gray-900/90 backdrop-blur-sm text-white rounded-lg hover:bg-gray-800/90 transition-all duration-200 shadow-lg border border-white/10"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Volver al Dashboard
        </Link>
      </div>

      <TemplateRenderer
        store={store}
        selectedTemplate={store?.schema?.templateConfig?.layout || 'single-page-modern'}
        liveText={liveText}
        onTextEdit={(id: string, text: string) => {
          setLiveText(prev => ({ ...prev, [id]: text }))
        }}
        onCartAdd={(product) => {
          console.log('Adding to cart:', product)
          // TODO: Implement cart functionality
        }}
      />
      
      {/* 🤖 AI STORE EDITOR */}
      <AIStoreEditor
        storeData={store}
        onStoreUpdate={(updatedStore) => {
          console.log('🔄 Actualizando tienda con AI:', updatedStore)
          setStore(updatedStore)
        }}
        isVisible={showAIEditor}
        onToggle={() => setShowAIEditor(!showAIEditor)}
      />
    </div>
  )
}
