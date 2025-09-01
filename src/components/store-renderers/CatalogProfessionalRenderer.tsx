import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ShoppingCart, Search, Filter, Grid, List, Download, Printer, Share2, ChevronDown, Star } from 'lucide-react'

interface CatalogProfessionalRendererProps {
  store: any
  editMode?: boolean
  onTextEdit?: (id: string, text: string) => void
  onCartAdd?: (product: any) => void
}

export function CatalogProfessionalRenderer({ 
  store, 
  editMode = false, 
  onTextEdit, 
  onCartAdd 
}: CatalogProfessionalRendererProps) {
  
  const { schema, enriched_products, business_info } = store
  const colors = schema?.designTokens?.colors || {}
  const [viewMode, setViewMode] = useState<'grid' | 'list' | 'table'>('grid')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sortBy, setSortBy] = useState('name')
  const [itemsPerPage, setItemsPerPage] = useState(12)
  const [currentPage, setCurrentPage] = useState(1)

  const categories = [
    { id: 'all', name: 'Todos', count: enriched_products?.length || 0 },
    { id: 'category1', name: 'Categoría 1', count: Math.floor((enriched_products?.length || 0) * 0.4) },
    { id: 'category2', name: 'Categoría 2', count: Math.floor((enriched_products?.length || 0) * 0.35) },
    { id: 'category3', name: 'Categoría 3', count: Math.floor((enriched_products?.length || 0) * 0.25) }
  ]

  const handleAddToCart = (product: any) => {
    onCartAdd?.(product)
  }

  return (
    <div 
      className="catalog-professional min-h-screen"
      style={{ background: colors.background || '#ffffff' }}
    >
      {/* ===== PROFESSIONAL HEADER ===== */}
      <header className="bg-white border-b-2 border-gray-100 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6">
          {/* Top Bar */}
          <div className="flex items-center justify-between py-4 border-b border-gray-100">
            <div className="flex items-center gap-4">
              <div 
                className="w-12 h-12 rounded flex items-center justify-center text-white text-xl font-bold"
                style={{ backgroundColor: colors.primary || '#1f2937' }}
              >
                {business_info?.name?.charAt(0) || 'C'}
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  {business_info?.name || 'Catálogo Profesional'}
                </h1>
                <p className="text-sm text-gray-600">Catálogo de productos - Edición 2024</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
                <Download className="w-4 h-4" />
                Exportar PDF
              </button>
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
                <Printer className="w-4 h-4" />
                Imprimir
              </button>
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
                <Share2 className="w-4 h-4" />
                Compartir
              </button>
            </div>
          </div>

          {/* Navigation & Controls */}
          <div className="flex items-center justify-between py-4">
            <nav className="flex items-center gap-8">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`pb-2 text-sm font-medium transition-colors border-b-2 ${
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

            <div className="flex items-center gap-4">
              {/* Search */}
              <div className="relative">
                <input
                  type="text"
                  placeholder="Buscar productos..."
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-64"
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              </div>

              {/* View Mode */}
              <div className="flex border border-gray-300 rounded-lg overflow-hidden">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 ${viewMode === 'grid' ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'}`}
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 border-l ${viewMode === 'list' ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'}`}
                >
                  <List className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('table')}
                  className={`p-2 border-l ${viewMode === 'table' ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'}`}
                >
                  <Filter className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ===== CATALOG CONTENT ===== */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        
        {/* Filters & Sort Bar */}
        <div className="flex items-center justify-between mb-8 bg-gray-50 rounded-lg p-4">
          <div className="flex items-center gap-6">
            <span className="text-sm font-medium text-gray-700">
              Mostrando {enriched_products?.length || 0} productos
            </span>
            
            <div className="flex items-center gap-2">
              <label className="text-sm text-gray-600">Ordenar por:</label>
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="name">Nombre</option>
                <option value="price-low">Precio: Menor a Mayor</option>
                <option value="price-high">Precio: Mayor a Menor</option>
                <option value="newest">Más Nuevos</option>
                <option value="popular">Más Populares</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              <label className="text-sm text-gray-600">Mostrar:</label>
              <select 
                value={itemsPerPage}
                onChange={(e) => setItemsPerPage(Number(e.target.value))}
                className="px-3 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value={12}>12 por página</option>
                <option value={24}>24 por página</option>
                <option value={48}>48 por página</option>
                <option value={96}>96 por página</option>
              </select>
            </div>
          </div>

          <div className="text-sm text-gray-500">
            Página {currentPage} de {Math.ceil((enriched_products?.length || 0) / itemsPerPage)}
          </div>
        </div>

        {/* Product Display */}
        {viewMode === 'grid' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
            {enriched_products?.map((product: any, index: number) => (
              <motion.div
                key={product.id || index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow group"
              >
                {/* Product Image */}
                <div className="aspect-square bg-gray-50 flex items-center justify-center border-b border-gray-100 relative">
                  <div className="text-center text-gray-500">
                    <div className="text-4xl mb-2">📦</div>
                    <p className="text-xs px-2">{product.name}</p>
                  </div>
                  
                  {/* Product Code */}
                  <div className="absolute top-2 left-2 bg-white px-2 py-1 rounded text-xs font-mono text-gray-600">
                    #{String(index + 1).padStart(3, '0')}
                  </div>
                </div>

                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                    {product.name}
                  </h3>
                  
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                    {product.description}
                  </p>

                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 text-yellow-400 fill-current" />
                    ))}
                    <span className="text-xs text-gray-500 ml-1">(4.8)</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xl font-bold" style={{ color: colors.primary }}>
                        ${product.price}
                      </div>
                      <div className="text-xs text-gray-500">+ IVA</div>
                    </div>
                    
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="px-4 py-2 text-sm font-medium text-white rounded-lg transition-colors hover:opacity-90"
                      style={{ backgroundColor: colors.accent || '#059669' }}
                    >
                      Agregar
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {viewMode === 'list' && (
          <div className="space-y-4 mb-8">
            {enriched_products?.map((product: any, index: number) => (
              <motion.div
                key={product.id || index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-lg border border-gray-200 p-6 flex gap-6 hover:shadow-md transition-shadow"
              >
                <div className="w-24 h-24 bg-gray-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <div className="text-center text-gray-500">
                    <div className="text-2xl mb-1">📦</div>
                    <p className="text-xs">#{String(index + 1).padStart(3, '0')}</p>
                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">
                        {product.name}
                      </h3>
                      <p className="text-gray-600 mb-2">
                        {product.description}
                      </p>
                      <div className="flex items-center gap-1 mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-3 h-3 text-yellow-400 fill-current" />
                        ))}
                        <span className="text-sm text-gray-500 ml-1">(4.8) • 127 reseñas</span>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span>SKU: PRD-{String(index + 1).padStart(4, '0')}</span>
                        <span>Stock: Disponible</span>
                        <span>Categoría: General</span>
                      </div>
                    </div>
                    
                    <div className="text-right ml-6">
                      <div className="text-2xl font-bold mb-1" style={{ color: colors.primary }}>
                        ${product.price}
                      </div>
                      <div className="text-sm text-gray-500 mb-3">+ IVA incluido</div>
                      <button
                        onClick={() => handleAddToCart(product)}
                        className="px-6 py-2 text-white rounded-lg font-medium transition-colors hover:opacity-90"
                        style={{ backgroundColor: colors.accent || '#059669' }}
                      >
                        Agregar al Carrito
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {viewMode === 'table' && (
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden mb-8">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Código</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Producto</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Descripción</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Precio</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Stock</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Acción</th>
                </tr>
              </thead>
              <tbody>
                {enriched_products?.map((product: any, index: number) => (
                  <tr key={product.id || index} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4 font-mono text-sm">
                      #{String(index + 1).padStart(3, '0')}
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-semibold text-gray-900">{product.name}</div>
                      <div className="text-sm text-gray-500">SKU: PRD-{String(index + 1).padStart(4, '0')}</div>
                    </td>
                    <td className="py-3 px-4 text-gray-600 max-w-xs">
                      <p className="line-clamp-2">{product.description}</p>
                    </td>
                    <td className="py-3 px-4">
                      <div className="text-lg font-bold" style={{ color: colors.primary }}>
                        ${product.price}
                      </div>
                      <div className="text-xs text-gray-500">+ IVA</div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        Disponible
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <button
                        onClick={() => handleAddToCart(product)}
                        className="px-4 py-1 text-sm text-white rounded font-medium transition-colors hover:opacity-90"
                        style={{ backgroundColor: colors.accent || '#059669' }}
                      >
                        Agregar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        <div className="flex items-center justify-between bg-white rounded-lg border border-gray-200 px-6 py-4">
          <div className="text-sm text-gray-700">
            Mostrando <span className="font-medium">1</span> a <span className="font-medium">{Math.min(itemsPerPage, enriched_products?.length || 0)}</span> de <span className="font-medium">{enriched_products?.length || 0}</span> resultados
          </div>
          
          <div className="flex gap-2">
            <button 
              disabled={currentPage === 1}
              className="px-3 py-1 text-sm border border-gray-300 rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
            >
              Anterior
            </button>
            
            {[1, 2, 3].map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`px-3 py-1 text-sm border rounded ${
                  currentPage === page
                    ? 'text-white border-transparent'
                    : 'text-gray-700 border-gray-300 hover:bg-gray-50'
                }`}
                style={{ 
                  backgroundColor: currentPage === page ? colors.primary : 'white'
                }}
              >
                {page}
              </button>
            ))}
            
            <button 
              disabled={currentPage >= Math.ceil((enriched_products?.length || 0) / itemsPerPage)}
              className="px-3 py-1 text-sm border border-gray-300 rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
            >
              Siguiente
            </button>
          </div>
        </div>
      </main>

      {/* ===== PROFESSIONAL FOOTER ===== */}
      <footer className="bg-gray-900 text-white py-8 mt-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-lg font-bold mb-4">{business_info?.name || 'Catálogo Profesional'}</h3>
              <p className="text-gray-400 text-sm mb-4">
                Catálogo digital actualizado • Versión 2024.1
              </p>
              <div className="text-sm text-gray-500">
                Última actualización: {new Date().toLocaleDateString()}
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Información</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Términos y Condiciones</li>
                <li>Política de Precios</li>
                <li>Garantías</li>
                <li>Envíos y Devoluciones</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Soporte</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Centro de Ayuda</li>
                <li>Contacto Técnico</li>
                <li>Solicitar Presupuesto</li>
                <li>Asesoría Comercial</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Contacto</h4>
              <div className="space-y-2 text-sm text-gray-400">
                <p>📞 +1 (555) 123-4567</p>
                <p>📧 ventas@empresa.com</p>
                <p>📍 123 Business Ave, City</p>
                <p>🕒 Lun-Vie: 8:00-18:00</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
            <p>© 2024 {business_info?.name} • Vende fácil, sueña grande 💙</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
