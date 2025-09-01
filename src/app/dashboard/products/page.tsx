'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { supabase } from '@/lib/supabase'
import { X, Plus, Edit, Trash2, Image, Camera, Package, DollarSign } from 'lucide-react'
import { VariantSystem } from './variant-system-new'

interface WholesalePrice {
  min_quantity: number
  max_quantity: number | null
  price: number
}

interface ColorVariant {
  color: string
  image_url: string
  stock: number
}

interface SizeVariant {
  size: string
  stock: number
  price_adjustment: number
}

interface ProductVariants {
  enabled: boolean
  colors: ColorVariant[]
  sizes: SizeVariant[]
}

interface Product {
  id: string
  name: string
  description: string | null
  price: number
  image_url: string | null
  images: string[]
  category: string | null
  stock: number
  is_active: boolean
  created_at: string
  wholesale_prices?: WholesalePrice[]
  enable_wholesale: boolean
  variants: ProductVariants | null
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)

  const fileInputRef = useRef<HTMLInputElement>(null)
  
  // Estados del formulario
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    stock: '',
    category: '',
    images: [] as string[],
    enable_wholesale: false,
    wholesale_prices: [] as WholesalePrice[],
    variants_enabled: false
  })

  const [variantColors, setVariantColors] = useState<ColorVariant[]>([])
  const [variantSizes, setVariantSizes] = useState<SizeVariant[]>([])

  const categories = [
    'Tecnología', 'Moda', 'Hogar', 'Deportes', 'Belleza', 'Alimentación', 
    'Libros', 'Arte', 'Electrónicos', 'Mascotas', 'Salud', 'Accesorios'
  ]

  // Función para obtener campos relevantes por categoría
  const getVariantFieldsByCategory = (category: string) => {
    const categoryFields = {
      'Moda': ['size', 'color'],
      'Electrónicos': ['memory', 'color'],
      'Deportes': ['size', 'gender'],
      'Belleza': ['tone', 'volume'],
      'Hogar': ['color'],
      'Accesorios': ['size', 'color']
    }
    return categoryFields[category as keyof typeof categoryFields] || []
  }

  // Opciones predefinidas por campo
  const fieldOptions = {
    size: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    color: ['Rojo', 'Azul', 'Negro', 'Blanco', 'Verde', 'Amarillo', 'Rosa', 'Morado'],
    memory: ['16GB', '32GB', '64GB', '128GB', '256GB', '512GB', '1TB'],
    gender: ['Hombre', 'Mujer', 'Unisex'],
    tone: ['Claro', 'Medio', 'Oscuro'],
    volume: ['50ml', '100ml', '200ml', '500ml']
  }

  // Función para subir imágenes
  const handleImageUpload = (files: FileList) => {
    Array.from(files).forEach(file => {
      const reader = new FileReader()
      reader.onload = (e) => {
        const imageUrl = e.target?.result as string
        setFormData(prev => ({
          ...prev,
          images: [...prev.images, imageUrl]
        }))
      }
      reader.readAsDataURL(file)
    })
  }

  // Remover imagen
  const removeImage = (index: number) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }))
  }

  // Agregar nivel de precio mayorista
  const addWholesalePrice = () => {
    setFormData(prev => ({
      ...prev,
      wholesale_prices: [...prev.wholesale_prices, {
        min_quantity: 1,
        max_quantity: null,
        price: parseFloat(prev.price) || 0
      }]
    }))
  }

  // Remover nivel de precio mayorista
  const removeWholesalePrice = (index: number) => {
    setFormData(prev => ({
      ...prev,
      wholesale_prices: prev.wholesale_prices.filter((_, i) => i !== index)
    }))
  }

  // Actualizar precio mayorista
  const updateWholesalePrice = (index: number, field: keyof WholesalePrice, value: number | null) => {
    setFormData(prev => ({
      ...prev,
      wholesale_prices: prev.wholesale_prices.map((price, i) => 
        i === index ? { ...price, [field]: value } : price
      )
    }))
  }

  // Cargar productos
  const loadProducts = async () => {
    setLoading(true)
    try {
      // Obtener el usuario actual
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        console.error('Usuario no autenticado')
        setLoading(false)
        return
      }

      // Asegurar que el usuario tiene una tienda
      const storeId = await ensureUserHasStore(user)

      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('store_id', storeId) // Usar el ID de la tienda real
        .eq('is_active', true)
        .order('created_at', { ascending: false })

      if (error) {
        console.error('Error cargando productos:', error)
        return
      }

      setProducts(data || [])
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
  }

  // Crear tienda por defecto si no existe usando API route
  const ensureUserHasStore = async (user: any) => {
    try {
      const response = await fetch('/api/ensure-store', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId: user.id
        })
      })

      if (!response.ok) {
        const errorData = await response.json()
        console.error('Error en API ensure-store:', errorData)
        throw new Error(errorData.error || 'Error creando tienda')
      }

      const { storeId } = await response.json()
      return storeId
    } catch (error) {
      console.error('Error en ensureUserHasStore:', error)
      throw error
    }
  }

  // Agregar producto
  const addProduct = async () => {
    if (!formData.name || !formData.price) return

    try {
      // Obtener el usuario actual
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        console.error('Usuario no autenticado')
        return
      }

      // Asegurar que el usuario tiene una tienda
      const storeId = await ensureUserHasStore(user)

      const { data, error } = await supabase
        .from('products')
        .insert([{
          store_id: storeId, // Usar el ID de la tienda real
          name: formData.name,
          description: formData.description || null,
          price: parseFloat(formData.price),
          stock: parseInt(formData.stock) || 0,
          category: formData.category,
          image_url: formData.images[0] || null,
          images: formData.images,
          enable_wholesale: formData.enable_wholesale,
          wholesale_prices: formData.enable_wholesale ? formData.wholesale_prices : null,
          variants: formData.variants_enabled ? { enabled: true, colors: variantColors, sizes: variantSizes } : null,
          is_active: true
        }])
        .select()

      if (error) {
        console.error('Error agregando producto:', error)
        alert(`Error agregando producto: ${error.message}`)
        return
      }

      setFormData({ name: '', description: '', price: '', stock: '', category: '', images: [], enable_wholesale: false, wholesale_prices: [], variants_enabled: false })
        setVariantColors([])
        setVariantSizes([])
      setShowAddForm(false)
      loadProducts()
      alert('¡Producto agregado exitosamente!')
    } catch (error) {
      console.error('Error:', error)
      alert(`Error: ${error instanceof Error ? error.message : 'Error desconocido'}`)
    }
  }

  // Editar producto
  const updateProduct = async () => {
    if (!editingProduct || !formData.name || !formData.price) return

    try {
      const { error } = await supabase
        .from('products')
        .update({
          name: formData.name,
          description: formData.description || null,
          price: parseFloat(formData.price),
          stock: parseInt(formData.stock) || 0,
          category: formData.category,
          image_url: formData.images[0] || null,
          images: formData.images,
          enable_wholesale: formData.enable_wholesale,
          wholesale_prices: formData.enable_wholesale ? formData.wholesale_prices : null,
          variants: formData.variants_enabled ? { enabled: true, colors: variantColors, sizes: variantSizes } : null,
        })
        .eq('id', editingProduct.id)

      if (error) {
        console.error('Error actualizando producto:', error)
        alert(`Error actualizando producto: ${error.message}`)
        return
      }

      setFormData({ name: '', description: '', price: '', stock: '', category: '', images: [], enable_wholesale: false, wholesale_prices: [], variants_enabled: false })
        setVariantColors([])
        setVariantSizes([])
      setEditingProduct(null)
      setShowAddForm(false)
      loadProducts()
      alert('¡Producto actualizado exitosamente!')
    } catch (error) {
      console.error('Error:', error)
      alert(`Error: ${error instanceof Error ? error.message : 'Error desconocido'}`)
    }
  }

  // Eliminar producto
  const deleteProduct = async (id: string) => {
    if (!confirm('¿Estás seguro de eliminar este producto?')) return

    try {
      const { error } = await supabase
        .from('products')
        .update({ is_active: false })
        .eq('id', id)

      if (error) {
        console.error('Error eliminando producto:', error)
        return
      }

      loadProducts()
    } catch (error) {
      console.error('Error:', error)
    }
  }

  useEffect(() => {
    loadProducts()
  }, [])

  // Stats calculadas
  const stats = {
    total: products.length,
    active: products.filter(p => p.is_active).length,
    averagePrice: products.length > 0 
      ? products.reduce((sum, p) => sum + p.price, 0) / products.length 
      : 0
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-gray-300">Cargando productos...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl md:text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              📦 Productos
            </h1>
            <p className="text-gray-400 mt-2">Gestiona el catálogo de tu tienda</p>
          </div>
          <button
            onClick={() => setShowAddForm(true)}
            className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-purple-700 hover:to-pink-700 transition-all duration-300 flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Agregar Producto
          </button>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                <Package className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{stats.total}</p>
                <p className="text-gray-400 text-sm">Total productos</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
                <Package className="w-6 h-6 text-green-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{stats.active}</p>
                <p className="text-gray-400 text-sm">Productos activos</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-yellow-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">${stats.averagePrice.toFixed(0)}</p>
                <p className="text-gray-400 text-sm">Precio promedio</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Products Grid */}
        {products.length === 0 ? (
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-12 border border-white/20 text-center">
            <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">No hay productos aún</h3>
            <p className="text-gray-400 mb-6">Comienza agregando tu primer producto</p>
            <button
              onClick={() => setShowAddForm(true)}
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-xl font-semibold"
            >
              Agregar Primer Producto
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -5 }}
                className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 overflow-hidden"
              >
                {/* Product Image */}
                <div className="h-48 bg-gradient-to-br from-purple-500/20 to-pink-500/20 relative flex items-center justify-center">
                  {product.image_url || (product.images && product.images[0]) ? (
                    <img
                      src={product.image_url || product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Image className="w-12 h-12 text-gray-400" />
                  )}
                  {product.category && (
                    <span className="absolute top-3 right-3 bg-purple-500/80 text-white text-xs px-2 py-1 rounded-full">
                      {product.category}
                    </span>
                  )}
                  {product.images && product.images.length > 1 && (
                    <span className="absolute bottom-3 right-3 bg-black/60 text-white text-xs px-2 py-1 rounded-full">
                      +{product.images.length - 1} fotos
                    </span>
                  )}
                </div>

                {/* Product Info */}
                <div className="p-6">
                  <h3 className="font-semibold text-white text-lg mb-2">{product.name}</h3>
                  <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                    {product.description || 'Sin descripción'}
                  </p>
                  
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-bold text-green-400">
                      ${product.price.toFixed(2)}
                    </span>
                    <span className="text-sm text-gray-400">
                      Stock: {product.stock}
                    </span>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setEditingProduct(product)
                        setFormData({
                          name: product.name,
                          description: product.description || '',
                          price: product.price.toString(),
                          stock: product.stock.toString(),
                          category: product.category || '',
                          images: product.images || [],
                          enable_wholesale: product.enable_wholesale || false,
                          wholesale_prices: product.wholesale_prices || [],
                          variants_enabled: !!product.variants?.enabled
                        })
                        // Cargar variantes existentes
                        setVariantColors(product.variants?.colors || [])
                        setVariantSizes(product.variants?.sizes || [])
                        setShowAddForm(true)
                      }}
                      className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
                    >
                      <Edit className="w-4 h-4" />
                      Editar
                    </button>
                    <button 
                      onClick={() => deleteProduct(product.id)}
                      className="bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Modal */}
        <AnimatePresence>
          {showAddForm && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-gray-900 rounded-2xl border border-white/20 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
              >
                <div className="p-6">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-white">
                      {editingProduct ? 'Editar Producto' : 'Agregar Producto'}
                    </h2>
                    <button
                      onClick={() => {
                        setShowAddForm(false)
                        setEditingProduct(null)
                        setFormData({ name: '', description: '', price: '', stock: '', category: '', images: [], enable_wholesale: false, wholesale_prices: [], variants_enabled: false })
        setVariantColors([])
        setVariantSizes([])
                      }}
                      className="text-gray-400 hover:text-white"
                    >
                      <X className="w-6 h-6" />
                    </button>
                  </div>

                  {/* Form */}
                  <div className="space-y-6">
                    {/* Images Section */}
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-3">
                        Imágenes del Producto
                      </label>
                      
                      <div className="grid grid-cols-4 gap-4 mb-4">
                        {formData.images.map((image, index) => (
                          <div key={index} className="relative group">
                            <img
                              src={image}
                              alt={`Producto ${index + 1}`}
                              className="w-full h-20 object-cover rounded-lg"
                            />
                            <button
                              onClick={() => removeImage(index)}
                              className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              <X className="w-3 h-3" />
                            </button>
                            {index === 0 && (
                              <span className="absolute bottom-1 left-1 bg-green-500 text-white text-xs px-2 py-1 rounded">
                                Principal
                              </span>
                            )}
                          </div>
                        ))}
                        
                        <button
                          onClick={() => fileInputRef.current?.click()}
                          className="w-full h-20 border-2 border-dashed border-gray-600 rounded-lg flex flex-col items-center justify-center text-gray-400 hover:border-purple-400 hover:text-purple-400 transition-colors"
                        >
                          <Camera className="w-6 h-6 mb-1" />
                          <span className="text-xs">Agregar</span>
                        </button>
                      </div>

                      <input
                        ref={fileInputRef}
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={(e) => e.target.files && handleImageUpload(e.target.files)}
                        className="hidden"
                      />
                    </div>

                    {/* Basic Info */}
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Nombre del Producto *
                        </label>
                        <input
                          type="text"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:border-purple-400 focus:outline-none"
                          placeholder="Nombre del producto"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Categoría
                        </label>
                        <select
                          value={formData.category}
                          onChange={(e) => {
                            const newCategory = e.target.value
                            setFormData({ 
                              ...formData, 
                              category: newCategory,
                              variants_enabled: newCategory === 'Moda' // Auto-habilitar para Moda
                            })
                          }}
                          className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:border-purple-400 focus:outline-none"
                        >
                          <option value="" className="bg-gray-800">Seleccionar categoría</option>
                          {categories.map(cat => (
                            <option key={cat} value={cat} className="bg-gray-800">{cat}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Descripción
                      </label>
                      <textarea
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        rows={3}
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:border-purple-400 focus:outline-none"
                        placeholder="Descripción del producto"
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Precio *
                        </label>
                        <input
                          type="number"
                          step="0.01"
                          value={formData.price}
                          onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                          className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:border-purple-400 focus:outline-none"
                          placeholder="0.00"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Stock
                        </label>
                        <input
                          type="number"
                          value={formData.stock}
                          onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                          className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:border-purple-400 focus:outline-none"
                          placeholder="0"
                        />
                      </div>
                    </div>

                    {/* Sistema de Variantes - Checkbox para activar */}
                    <div className="bg-gray-800 p-4 rounded-lg">
                      <div className="flex items-center gap-2 mb-4">
                        <input
                          type="checkbox"
                          id="variants_enabled"
                          checked={formData.variants_enabled}
                          onChange={(e) => setFormData({ ...formData, variants_enabled: e.target.checked })}
                          className="w-4 h-4 text-purple-600 bg-gray-700 border-gray-600 rounded focus:ring-purple-500"
                        />
                        <label htmlFor="variants_enabled" className="text-white font-medium">
                          🎨 Habilitar Colores y Tallas
                        </label>
                      </div>
                      {formData.variants_enabled && (
                        <VariantSystem
                          category={formData.category}
                          colors={variantColors}
                          sizes={variantSizes}
                          onColorsChange={setVariantColors}
                          onSizesChange={setVariantSizes}
                        />
                      )}
                    </div>

                    {/* Wholesale Pricing Section */}
                    <div className="bg-purple-500/10 border border-purple-400/30 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            id="enable_wholesale"
                            checked={formData.enable_wholesale}
                            onChange={(e) => setFormData({ ...formData, enable_wholesale: e.target.checked })}
                            className="w-4 h-4 text-purple-600 bg-gray-700 border-gray-600 rounded focus:ring-purple-500"
                          />
                          <label htmlFor="enable_wholesale" className="text-white font-medium">
                            💼 Habilitar Precios por Mayor
                          </label>
                        </div>
                        {formData.enable_wholesale && (
                          <button
                            type="button"
                            onClick={addWholesalePrice}
                            className="bg-purple-600 hover:bg-purple-700 text-white px-3 py-1 rounded-lg text-sm transition-colors flex items-center gap-1"
                          >
                            <Plus className="w-4 h-4" />
                            Agregar Nivel
                          </button>
                        )}
                      </div>

                      {formData.enable_wholesale && (
                        <div className="space-y-3">
                          <p className="text-gray-400 text-sm">
                            Configura diferentes precios según la cantidad comprada. Ej: 1-9 unidades = $100, 10-49 = $90, 50+ = $80
                          </p>
                          
                          {formData.wholesale_prices.map((wholesalePrice, index) => (
                            <div key={index} className="bg-white/5 border border-white/10 rounded-lg p-3">
                              <div className="grid grid-cols-12 gap-2 items-center">
                                <div className="col-span-3">
                                  <label className="block text-xs text-gray-400 mb-1">Desde</label>
                                  <input
                                    type="number"
                                    min="1"
                                    value={wholesalePrice.min_quantity}
                                    onChange={(e) => updateWholesalePrice(index, 'min_quantity', parseInt(e.target.value))}
                                    className="w-full px-2 py-1 bg-white/10 border border-white/20 rounded text-white text-sm"
                                    placeholder="1"
                                  />
                                </div>
                                <div className="col-span-3">
                                  <label className="block text-xs text-gray-400 mb-1">Hasta</label>
                                  <input
                                    type="number"
                                    value={wholesalePrice.max_quantity || ''}
                                    onChange={(e) => updateWholesalePrice(index, 'max_quantity', e.target.value ? parseInt(e.target.value) : null)}
                                    className="w-full px-2 py-1 bg-white/10 border border-white/20 rounded text-white text-sm"
                                    placeholder="∞"
                                  />
                                </div>
                                <div className="col-span-4">
                                  <label className="block text-xs text-gray-400 mb-1">Precio</label>
                                  <input
                                    type="number"
                                    step="0.01"
                                    value={wholesalePrice.price}
                                    onChange={(e) => updateWholesalePrice(index, 'price', parseFloat(e.target.value))}
                                    className="w-full px-2 py-1 bg-white/10 border border-white/20 rounded text-white text-sm"
                                    placeholder="0.00"
                                  />
                                </div>
                                <div className="col-span-2 flex justify-end">
                                  <button
                                    type="button"
                                    onClick={() => removeWholesalePrice(index)}
                                    className="text-red-400 hover:text-red-300 p-1"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              </div>
                              <div className="mt-2 text-xs text-gray-400">
                                {wholesalePrice.min_quantity} - {wholesalePrice.max_quantity || '∞'} unidades = ${wholesalePrice.price}
                              </div>
                            </div>
                          ))}

                          {formData.wholesale_prices.length === 0 && (
                            <div className="text-center py-4 text-gray-400 text-sm">
                              No hay niveles de precios configurados. Haz clic en "Agregar Nivel" para comenzar.
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex gap-4 pt-4">
                      <button
                        onClick={() => {
                          setShowAddForm(false)
                          setEditingProduct(null)
                          setFormData({ name: '', description: '', price: '', stock: '', category: '', images: [], enable_wholesale: false, wholesale_prices: [], variants_enabled: false })
        setVariantColors([])
        setVariantSizes([])
                        }}
                        className="flex-1 bg-gray-600 hover:bg-gray-700 text-white py-3 px-6 rounded-lg transition-colors"
                      >
                        Cancelar
                      </button>
                      <button
                        onClick={editingProduct ? updateProduct : addProduct}
                        disabled={!formData.name || !formData.price}
                        className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 text-white py-3 px-6 rounded-lg transition-all duration-300"
                      >
                        {editingProduct ? 'Actualizar' : 'Agregar'} Producto
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
