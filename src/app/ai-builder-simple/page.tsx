'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, Wand2, Eye, ShoppingBag, Palette, Zap, CheckCircle } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function SimpleAIBuilder() {
  const router = useRouter()
  const [step, setStep] = useState<'setup' | 'generating' | 'done'>('setup')
  const [loading, setLoading] = useState(false)
  const [products, setProducts] = useState<any[]>([])
  const [generatedStore, setGeneratedStore] = useState<any>(null)
  
  const [formData, setFormData] = useState({
    storeName: '',
    businessType: 'tienda online',
    colorScheme: 'moderno'
  })

  const businessTypes = [
    'tienda online', 'restaurante', 'servicios', 'tecnología', 
    'moda', 'salud', 'educación', 'entretenimiento'
  ]

  const colorSchemes = [
    'moderno', 'elegante', 'divertido', 'profesional', 'minimalista'
  ]

  // Cargar productos al montar componente
  useEffect(() => {
    const loadProducts = async () => {
      try {
        const { supabase } = await import('@/lib/supabase')
        const { data, error } = await supabase
          .from('products')
          .select('*')
          .eq('is_active', true)
          .limit(10)

        if (error) throw error
        setProducts(data || [])
      } catch (error) {
        console.error('Error cargando productos:', error)
      }
    }
    loadProducts()
  }, [])

  const handleGenerate = async () => {
    if (!formData.storeName.trim()) {
      alert('Por favor ingresa el nombre de tu tienda')
      return
    }

    if (products.length === 0) {
      alert('No hay productos disponibles. Agrega productos primero.')
      return
    }

    setLoading(true)
    setStep('generating')

    try {
      console.log('🚀 Iniciando generación con GPT-5-mini...')
      
      const response = await fetch('/api/ai-site-builder-simple', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          storeName: formData.storeName,
          businessType: formData.businessType,
          colorScheme: formData.colorScheme,
          userProducts: products
        })
      })

      const result = await response.json()
      console.log('✅ Resultado:', result)

      if (!result.success) {
        throw new Error(result.error || 'Error generando tienda')
      }

      setGeneratedStore(result)
      setStep('done')

      // Redirigir a vista previa después de 2 segundos
      setTimeout(() => {
        router.push(`/preview-simple/${result.storeId}`)
      }, 2000)

    } catch (error: any) {
      console.error('❌ Error:', error)
      alert(`Error: ${error.message}`)
      setStep('setup')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-gray-900 to-indigo-900 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center mb-6">
            <Sparkles className="w-12 h-12 text-purple-400 mr-4" />
            <h1 className="text-4xl md:text-5xl font-bold text-white">
              AI Site Builder
            </h1>
          </div>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Genera tu tienda completa con GPT-5-mini usando tus productos reales
          </p>
          {products.length > 0 && (
            <p className="text-purple-300 mt-4">
              ✅ {products.length} productos disponibles
            </p>
          )}
        </motion.div>

        {/* Setup Step */}
        {step === 'setup' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20"
          >
            <div className="space-y-6">
              
              {/* Store Name */}
              <div>
                <label className="block text-white font-semibold mb-2">
                  Nombre de tu Tienda
                </label>
                <input
                  type="text"
                  value={formData.storeName}
                  onChange={(e) => setFormData(prev => ({ ...prev, storeName: e.target.value }))}
                  placeholder="Ej: TechStore Pro"
                  className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              {/* Business Type */}
              <div>
                <label className="block text-white font-semibold mb-2">
                  Tipo de Negocio
                </label>
                <select
                  value={formData.businessType}
                  onChange={(e) => setFormData(prev => ({ ...prev, businessType: e.target.value }))}
                  className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  {businessTypes.map(type => (
                    <option key={type} value={type} className="bg-gray-800">
                      {type.charAt(0).toUpperCase() + type.slice(1)}
                    </option>
                  ))}
                </select>
              </div>

              {/* Color Scheme */}
              <div>
                <label className="block text-white font-semibold mb-2">
                  Estilo Visual
                </label>
                <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
                  {colorSchemes.map(scheme => (
                    <button
                      key={scheme}
                      onClick={() => setFormData(prev => ({ ...prev, colorScheme: scheme }))}
                      className={`p-3 rounded-lg border-2 transition-all ${
                        formData.colorScheme === scheme
                          ? 'border-purple-400 bg-purple-500/20 text-purple-300'
                          : 'border-gray-600 text-gray-300 hover:border-gray-500'
                      }`}
                    >
                      <Palette className="w-5 h-5 mx-auto mb-1" />
                      <span className="text-sm capitalize">{scheme}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Products Preview */}
              {products.length > 0 && (
                <div className="bg-gray-800/30 rounded-lg p-4">
                  <h3 className="text-white font-semibold mb-3 flex items-center">
                    <ShoppingBag className="w-5 h-5 mr-2" />
                    Productos que se incluirán ({products.length})
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    {products.slice(0, 8).map(product => (
                      <div key={product.id} className="bg-gray-700/50 rounded p-2">
                        <p className="text-white text-sm font-medium truncate">
                          {product.name}
                        </p>
                        <p className="text-purple-300 text-xs">
                          ${product.price}
                        </p>
                      </div>
                    ))}
                  </div>
                  {products.length > 8 && (
                    <p className="text-gray-400 text-sm mt-2">
                      +{products.length - 8} productos más...
                    </p>
                  )}
                </div>
              )}

              {/* Generate Button */}
              <motion.button
                onClick={handleGenerate}
                disabled={loading || !formData.storeName.trim()}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-bold py-4 px-8 rounded-xl shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              >
                <Wand2 className="w-6 h-6 mr-3" />
                Generar Tienda con GPT-5-mini
              </motion.button>

            </div>
          </motion.div>
        )}

        {/* Generating Step */}
        {step === 'generating' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white/10 backdrop-blur-md rounded-2xl p-12 border border-white/20 text-center"
          >
            <div className="mb-8">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="w-16 h-16 mx-auto mb-6"
              >
                <Sparkles className="w-full h-full text-purple-400" />
              </motion.div>
              
              <h2 className="text-3xl font-bold text-white mb-4">
                Generando tu tienda...
              </h2>
              <p className="text-gray-300 mb-6">
                GPT-5-mini está creando tu sitio web completo con tus {products.length} productos
              </p>
              
              <div className="space-y-3 text-left max-w-md mx-auto">
                <div className="flex items-center text-purple-300">
                  <Zap className="w-5 h-5 mr-3" />
                  <span>Analizando productos y negocio...</span>
                </div>
                <div className="flex items-center text-purple-300">
                  <Palette className="w-5 h-5 mr-3" />
                  <span>Generando diseño y código HTML/CSS...</span>
                </div>
                <div className="flex items-center text-purple-300">
                  <ShoppingBag className="w-5 h-5 mr-3" />
                  <span>Creando carrito de compras...</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Done Step */}
        {step === 'done' && generatedStore && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white/10 backdrop-blur-md rounded-2xl p-12 border border-white/20 text-center"
          >
            <CheckCircle className="w-20 h-20 text-green-400 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-white mb-4">
              ¡Tienda generada exitosamente!
            </h2>
            <p className="text-gray-300 mb-6">
              GPT-5-mini creó "{generatedStore.storeName}" con {generatedStore.productsUsed} productos
            </p>
            
            <div className="bg-green-500/20 border border-green-500/30 rounded-lg p-4 mb-6">
              <p className="text-green-300 text-sm">
                Redirigiendo a vista previa en 2 segundos...
              </p>
            </div>

            <motion.button
              onClick={() => router.push(`/preview-simple/${generatedStore.storeId}`)}
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-r from-green-600 to-blue-600 text-white font-bold py-3 px-8 rounded-xl flex items-center mx-auto"
            >
              <Eye className="w-5 h-5 mr-2" />
              Ver Vista Previa Ahora
            </motion.button>
          </motion.div>
        )}

      </div>
    </div>
  )
}
