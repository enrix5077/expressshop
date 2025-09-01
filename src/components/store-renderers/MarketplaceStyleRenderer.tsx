import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ShoppingCart, Star, Filter, Grid, List, Search, ArrowUpDown, Heart, Eye, Truck, Shield, RefreshCw } from 'lucide-react'

interface MarketplaceStyleRendererProps {
  store: any
  editMode?: boolean
  onTextEdit?: (id: string, text: string) => void
  onCartAdd?: (product: any) => void
}

export function MarketplaceStyleRenderer({ 
  store, 
  editMode = false, 
  onTextEdit, 
  onCartAdd 
}: MarketplaceStyleRendererProps) {
  
  const { schema, enriched_products, business_info } = store
  const colors = schema?.designTokens?.colors || {}
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sortBy, setSortBy] = useState('name')
  const [cartCount, setCartCount] = useState(0)

  // ✅ USAR SOLO CATEGORÍAS REALES DE LOS PRODUCTOS DEL USUARIO
  const realCategories = Array.from(new Set(enriched_products?.map((p: any) => p.category || 'General') || ['General'])) as string[]
  const categories = [
    { id: 'all', name: 'Todos los productos', count: enriched_products?.length || 0 },
    ...realCategories.map((cat: string) => ({
      id: cat.toLowerCase().replace(/\s+/g, '-'),
      name: cat,
      count: enriched_products?.filter((p: any) => (p.category || 'General') === cat).length || 0
    }))
  ]

  const handleAddToCart = (product: any) => {
    setCartCount(prev => prev + 1)
    onCartAdd?.(product)
  }

  return (
    <div 
      className="marketplace-style min-h-screen"
      style={{ background: colors.background || '#f8fafc' }}
    >
      {/* ===== HEADER MARKETPLACE STYLE ===== */}
      <header 
        className="sticky top-0 z-40 bg-white shadow-md border-b"
        style={{ borderColor: colors.primary + '20' }}
      >
        <div className="max-w-7xl mx-auto px-4">
          {/* Top Bar */}
          <div className="flex items-center justify-between py-4">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div 
                className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold text-xl"
                style={{ backgroundColor: colors.primary || '#3B82F6' }}
              >
                {business_info?.name?.charAt(0) || 'M'}
              </div>
              <div>
                <h1 className="text-2xl font-bold" style={{ color: colors.text || '#1F2937' }}>
                  {business_info?.name || 'Marketplace Store'}
                </h1>
                <p className="text-sm text-gray-500">Tu marketplace de confianza</p>
              </div>
            </div>

            {/* Search Bar */}
            <div className="flex-1 max-w-2xl mx-8">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Buscar productos, marcas, categorías..."
                  className="w-full px-12 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 text-gray-700"
                  style={{ focusRingColor: colors.primary + '50' } as any}
                />
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <button 
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 px-6 py-1.5 rounded-full text-white font-medium"
                  style={{ backgroundColor: colors.primary || '#3B82F6' }}
                >
                  Buscar
                </button>
              </div>
            </div>

            {/* User Actions */}
            <div className="flex items-center gap-4">
              <button className="relative p-2 text-gray-600 hover:text-gray-900">
                <Heart className="w-6 h-6" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-xs text-white flex items-center justify-center">3</span>
              </button>
              
              <button className="relative p-2 text-gray-600 hover:text-gray-900">
                <ShoppingCart className="w-6 h-6" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-green-500 rounded-full text-xs text-white flex items-center justify-center font-bold">
                    {cartCount}
                  </span>
                )}
              </button>

              <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
            </div>
          </div>

          {/* Navigation Categories */}
          <div className="flex items-center justify-between py-3 border-t border-gray-100">
            <nav className="flex gap-8">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`pb-2 px-1 text-sm font-medium transition-colors border-b-2 ${
                    selectedCategory === category.id
                      ? 'border-current'
                      : 'border-transparent text-gray-600 hover:text-gray-900'
                  }`}
                  style={{ 
                    color: selectedCategory === category.id ? colors.primary : undefined,
                    borderColor: selectedCategory === category.id ? colors.primary : undefined
                  }}
                >
                  {category.name} ({category.count})
                </button>
              ))}
            </nav>
            
            <div className="flex items-center gap-3 text-sm text-gray-600">
              <Truck className="w-4 h-4" />
              <span>Envío gratis desde $50</span>
              <Shield className="w-4 h-4 ml-4" />
              <span>Compra protegida</span>
            </div>
          </div>
        </div>
      </header>

      {/* ===== BANNER PRINCIPAL ===== */}
      <section 
        className="py-12 relative overflow-hidden"
        style={{ 
          background: `linear-gradient(135deg, ${colors.primary || '#3B82F6'}, ${colors.secondary || '#8B5CF6'})`
        }}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <motion.h2 
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-4xl lg:text-5xl font-bold text-white mb-6"
              >
                ¡Ofertas increíbles te esperan!
              </motion.h2>
              <p className="text-xl text-white/90 mb-8">
                Descubre productos de calidad con los mejores precios del mercado
              </p>
              <div className="flex gap-4">
                <button className="px-8 py-3 bg-white text-gray-900 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                  Ver ofertas
                </button>
                <button className="px-8 py-3 border-2 border-white text-white rounded-lg font-semibold hover:bg-white/10 transition-colors">
                  Saber más
                </button>
              </div>
            </div>
            
            <div className="relative">
              <div className="w-full h-64 bg-white/10 rounded-2xl backdrop-blur-sm flex items-center justify-center">
                <span className="text-white/60 text-lg">Banner promocional</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CONTENIDO PRINCIPAL ===== */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* ===== SIDEBAR FILTROS ===== */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm border p-6 sticky top-32">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Filter className="w-5 h-5" />
                Filtros
              </h3>
              
              {/* Rango de precios */}
              <div className="mb-6">
                <h4 className="font-medium mb-3">Precio</h4>
                <div className="flex items-center gap-3">
                  <input type="number" placeholder="Min" className="w-20 px-3 py-2 border rounded text-sm" />
                  <span>-</span>
                  <input type="number" placeholder="Max" className="w-20 px-3 py-2 border rounded text-sm" />
                </div>
              </div>

              {/* Categorías */}
              <div className="mb-6">
                <h4 className="font-medium mb-3">Categorías</h4>
                {categories.slice(0, 5).map((category) => (
                  <label key={category.id} className="flex items-center gap-2 mb-2">
                    <input 
                      type="checkbox" 
                      className="rounded"
                      onChange={() => setSelectedCategory(category.id)}
                      checked={selectedCategory === category.id}
                    />
                    <span className="text-sm text-gray-600">{category.name} ({category.count})</span>
                  </label>
                ))}
              </div>

              {/* Calificación */}
              <div>
                <h4 className="font-medium mb-3">Calificación</h4>
                {[5, 4, 3].map((stars) => (
                  <label key={stars} className="flex items-center gap-2 mb-2">
                    <input type="checkbox" className="rounded" />
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`w-3 h-3 ${i < stars ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
                        />
                      ))}
                      <span className="text-xs text-gray-500">y más</span>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* ===== ÁREA DE PRODUCTOS ===== */}
          <div className="lg:col-span-3">
            {/* Barra de herramientas */}
            <div className="flex items-center justify-between mb-6 bg-white rounded-lg p-4 shadow-sm border">
              <div className="flex items-center gap-4">
                <span className="text-sm text-gray-600">
                  Mostrando {enriched_products?.length || 0} productos
                </span>
              </div>
              
              <div className="flex items-center gap-4">
                {/* Ordenar por */}
                <select 
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded text-sm"
                >
                  <option value="name">Ordenar por nombre</option>
                  <option value="price">Menor precio</option>
                  <option value="rating">Mejor calificados</option>
                  <option value="newest">Más nuevos</option>
                </select>
                
                {/* Vista */}
                <div className="flex border border-gray-300 rounded overflow-hidden">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 ${viewMode === 'grid' ? 'bg-gray-100' : 'hover:bg-gray-50'}`}
                  >
                    <Grid className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 border-l ${viewMode === 'list' ? 'bg-gray-100' : 'hover:bg-gray-50'}`}
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Grid/List de productos */}
            <div className={viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
              {enriched_products?.map((product: any, index: number) => (
                <motion.div
                  key={product.id || index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`bg-white rounded-lg shadow-sm border hover:shadow-md transition-shadow group ${
                    viewMode === 'list' ? 'flex gap-4 p-4' : 'overflow-hidden'
                  }`}
                >
                  {/* Imagen del producto */}
                  <div className={`relative ${viewMode === 'list' ? 'w-32 h-32 flex-shrink-0' : 'h-48'} bg-gray-100 flex items-center justify-center overflow-hidden`}>
                    <span className="text-gray-500 text-sm">{product.name}</span>
                    
                    {/* Acciones hover */}
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <div className="flex gap-2">
                        <button className="p-2 bg-white rounded-full text-gray-700 hover:bg-gray-100">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="p-2 bg-white rounded-full text-gray-700 hover:bg-gray-100">
                          <Heart className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className={`${viewMode === 'list' ? 'flex-1' : 'p-4'}`}>
                    <div className={viewMode === 'list' ? 'flex justify-between h-full' : ''}>
                      <div className={viewMode === 'list' ? 'flex-1' : ''}>
                        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                          {product.name}
                        </h3>
                        
                        <div className="flex items-center gap-1 mb-2">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-3 h-3 text-yellow-400 fill-current" />
                          ))}
                          <span className="text-xs text-gray-500 ml-1">(127 reseñas)</span>
                        </div>
                        
                        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                          {product.description}
                        </p>
                      </div>
                      
                      <div className={`${viewMode === 'list' ? 'text-right' : ''}`}>
                        <div className="text-2xl font-bold mb-3" style={{ color: colors.primary }}>
                          ${product.price}
                        </div>
                        
                        <button
                          onClick={() => handleAddToCart(product)}
                          className="w-full px-4 py-2 rounded-lg font-medium text-white transition-colors hover:opacity-90"
                          style={{ backgroundColor: colors.accent || '#10B981' }}
                        >
                          <span className="flex items-center justify-center gap-2">
                            <ShoppingCart className="w-4 h-4" />
                            Agregar
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            
            {/* Paginación */}
            <div className="flex justify-center mt-12">
              <div className="flex gap-2">
                {[1, 2, 3, '...', 8, 9, 10].map((page, index) => (
                  <button
                    key={index}
                    className={`px-3 py-2 rounded ${
                      page === 1 
                        ? 'text-white' 
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                    style={{ 
                      backgroundColor: page === 1 ? colors.primary : 'white',
                      border: '1px solid #e5e7eb'
                    }}
                  >
                    {page}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===== FOOTER MARKETPLACE ===== */}
      <footer className="bg-gray-900 text-white py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">{business_info?.name}</h3>
              <p className="text-gray-400 mb-4">
                Tu marketplace de confianza con los mejores productos y precios.
              </p>
              <div className="flex gap-4">
                <div className="w-8 h-8 bg-blue-600 rounded"></div>
                <div className="w-8 h-8 bg-green-600 rounded"></div>
                <div className="w-8 h-8 bg-pink-600 rounded"></div>
              </div>
            </div>
            
            {['Categorías', 'Ayuda', 'Empresa'].map((section) => (
              <div key={section}>
                <h4 className="text-lg font-semibold mb-4">{section}</h4>
                <ul className="space-y-2">
                  {['Opción 1', 'Opción 2', 'Opción 3', 'Opción 4'].map((item) => (
                    <li key={item}>
                      <a href="#" className="text-gray-400 hover:text-white transition-colors">
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>© 2024 {business_info?.name} • Vende fácil, sueña grande 💙</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
