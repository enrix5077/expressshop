'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { 
  ShoppingCart, 
  Plus, 
  Minus, 
  X, 
  Phone, 
  Mail, 
  MapPin,
  Star,
  Truck,
  Store as StoreIcon,
  CreditCard,
  Smartphone
} from 'lucide-react'
import { useParams } from 'next/navigation'
import { createSupabaseClient } from '@/lib/supabase'
import { formatPrice } from '@/lib/utils'
import Image from 'next/image'
import toast from 'react-hot-toast'

interface Product {
  id: string
  name: string
  description?: string
  price: number
  stock: number
  image_url?: string
  category?: string
  store_id: string
  is_active: boolean
  created_at: string
  variants?: {
    enabled: boolean
    colors?: { name: string; stock: number; image?: string }[]
    sizes?: { name: string; stock: number; price_adjustment: number }[]
  }
}

interface Store {
  id: string
  name: string
  slug: string
  logo_url: string | null
  contact_phone: string | null
  contact_email: string | null
  description: string | null
  delivery_fee: number
  accepts_delivery: boolean
  yappy_enabled: boolean
  nequi_enabled: boolean
}

interface CartItem {
  product: Product
  quantity: number
}

export default function StorePage() {
  const params = useParams()
  const slug = params.slug as string
  
  const [store, setStore] = useState<Store | null>(null)
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [cart, setCart] = useState<CartItem[]>([])
  const [cartOpen, setCartOpen] = useState(false)
  const [deliveryMethod, setDeliveryMethod] = useState<'pickup' | 'delivery'>('pickup')
  
  // Estados para modal de producto y variantes
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [selectedColor, setSelectedColor] = useState<string>('')
  const [selectedSize, setSelectedSize] = useState<string>('')
  const [quantity, setQuantity] = useState(1)
  const supabase = createSupabaseClient()

  useEffect(() => {
    const loadStore = async () => {
      try {
        // Get store by slug
        const { data: storeData, error: storeError } = await supabase
          .from('stores')
          .select('*')
          .eq('slug', slug)
          .single()

        if (storeError || !storeData) {
          console.error('Store not found')
          return
        }

        setStore(storeData)

        const { data: productsData, error: productsError } = await supabase
          .from('products')
          .select('*, variants')
          .eq('store_id', storeData.id)
          .eq('is_active', true)
          .order('created_at', { ascending: false })

        if (productsError) {
          console.error('Error loading products:', productsError)
          return
        }

        console.log('🔍 PRODUCTOS CARGADOS:', productsData)
        
        // 🔥 DEBUG MUY DETALLADO PARA VARIANTS
        console.log('🔍 TODOS LOS PRODUCTOS RAW:', productsData)
        
        const transformedProducts = productsData?.map((product: any) => {
          // Debug para TODOS los productos primero
          console.log(`📦 PRODUCTO: ${product.name}`, {
            variants_raw: product.variants,
            variants_type: typeof product.variants,
            variants_isArray: Array.isArray(product.variants),
            allFields: Object.keys(product)
          })
          
          if (product.variants && Array.isArray(product.variants)) {
            console.log('✅ PRODUCTO CON VARIANTS ARRAY:', product.name, product.variants)
            
            // Transformar estructura de variants para el modal
            const colors = Array.from(new Set(product.variants.map((v: any) => v.color).filter(Boolean)))
              .map(color => ({ name: color }))
            const sizes = Array.from(new Set(product.variants.map((v: any) => v.size).filter(Boolean)))
              .map(size => ({ name: size }))
            
            console.log(`🎨 COLORS EXTRAÍDOS (${product.name}):`, colors)
            console.log(`📏 SIZES EXTRAÍDOS (${product.name}):`, sizes)
            
            product.variants = {
              colors: colors.length > 0 ? colors : undefined,
              sizes: sizes.length > 0 ? sizes : undefined,
              original: product.variants // Mantener datos originales
            }
          } else if (product.variants) {
            console.log('⚠️ VARIANTS NO ES ARRAY:', product.name, typeof product.variants, product.variants)
          } else {
            console.log('❌ SIN VARIANTS:', product.name)
          }
          
          if (product.name?.includes('abrigo')) {
            console.log('🧥 PRODUCTO ABRIGO FINAL:', {
              name: product.name,
              variants: product.variants,
              hasVariants: !!product.variants,
              hasColors: !!product.variants?.colors,
              hasSizes: !!product.variants?.sizes,
              originalVariants: product.variants?.original
            })
          }
          
          return product
        }) || []
        
        setProducts(transformedProducts)
      } catch (error) {
        console.error('Error loading store:', error)
      } finally {
        setLoading(false)
      }
    }

    if (slug) {
      loadStore()
    }
  }, [slug, supabase])

  const addToCart = (product: Product) => {
    const existingItem = cart.find(item => item.product.id === product.id)
    
    if (existingItem) {
      if (existingItem.quantity < product.stock) {
        setCart(cart.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        ))
        toast.success('Cantidad actualizada')
      } else {
        toast.error('Stock insuficiente')
      }
    } else {
      if (product.stock > 0) {
        setCart([...cart, { product, quantity: 1 }])
        toast.success('Producto agregado al carrito')
      } else {
        toast.error('Producto sin stock')
      }
    }
  }

  const updateQuantity = (productId: string, newQuantity: number) => {
    if (newQuantity === 0) {
      removeFromCart(productId)
      return
    }

    const product = products.find(p => p.id === productId)
    if (product && newQuantity <= product.stock) {
      setCart(cart.map(item =>
        item.product.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      ))
    } else {
      toast.error('Stock insuficiente')
    }
  }

  const removeFromCart = (productId: string) => {
    setCart(cart.filter(item => item.product.id !== productId))
    toast.success('Producto eliminado del carrito')
  }

  const getCartTotal = () => {
    const subtotal = cart.reduce((total, item) => total + (item.product.price * item.quantity), 0)
    const deliveryFee = deliveryMethod === 'delivery' && store?.accepts_delivery ? store.delivery_fee : 0
    return { subtotal, deliveryFee, total: subtotal + deliveryFee }
  }

  const getCartItemsCount = () => {
    return cart.reduce((total, item) => total + item.quantity, 0)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 animate-pulse">
            <StoreIcon className="w-8 h-8 text-white" />
          </div>
          <div className="text-white text-lg">Cargando tienda...</div>
        </div>
      </div>
    )
  }

  if (!store) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🏪</div>
          <h1 className="text-2xl font-bold text-white mb-2">Tienda no encontrada</h1>
          <p className="text-gray-400">La tienda que buscas no existe o no está disponible</p>
        </div>
      </div>
    )
  }

  const { subtotal, deliveryFee, total } = getCartTotal()

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              {store.logo_url ? (
                <Image
                  src={store.logo_url}
                  alt={store.name}
                  width={48}
                  height={48}
                  className="rounded-xl"
                />
              ) : (
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                  <StoreIcon className="w-6 h-6 text-white" />
                </div>
              )}
              <div>
                <h1 className="text-xl font-bold text-white">{store.name}</h1>
                {store.description && (
                  <p className="text-gray-400 text-sm">{store.description}</p>
                )}
              </div>
            </div>
            
            <button
              onClick={() => setCartOpen(true)}
              className="relative bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 flex items-center space-x-2"
            >
              <ShoppingCart className="w-5 h-5" />
              <span>Carrito</span>
              {getCartItemsCount() > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-6 h-6 rounded-full flex items-center justify-center">
                  {getCartItemsCount()}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Store Info */}
      {(store.contact_phone || store.contact_email) && (
        <div className="bg-gray-800/50 border-b border-gray-700">
          <div className="max-w-6xl mx-auto px-4 py-3">
            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-300">
              {store.contact_phone && (
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4" />
                  <span>{store.contact_phone}</span>
                </div>
              )}
              {store.contact_email && (
                <div className="flex items-center space-x-2">
                  <Mail className="w-4 h-4" />
                  <span>{store.contact_email}</span>
                </div>
              )}
              {store.accepts_delivery && (
                <div className="flex items-center space-x-2">
                  <Truck className="w-4 h-4" />
                  <span>Delivery disponible (+{formatPrice(store.delivery_fee)})</span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Products Grid */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {products.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">📦</div>
            <h2 className="text-2xl font-bold text-white mb-2">Próximamente</h2>
            <p className="text-gray-400">Esta tienda está preparando su catálogo de productos</p>
          </div>
        ) : (
          <>
            <h2 className="text-2xl font-bold text-white mb-8">Nuestros Productos</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="glass-dark rounded-2xl overflow-hidden hover:bg-white/10 transition-all duration-300"
                >
                  <div className="relative h-48 bg-gray-700">
                    {product.image_url ? (
                      <Image
                        src={product.image_url}
                        alt={product.name}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex items-center justify-center h-full">
                        <div className="text-6xl">🍽️</div>
                      </div>
                    )}
                  </div>

                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-white mb-2">{product.name}</h3>
                    {product.description && (
                      <p className="text-gray-400 text-sm mb-4">{product.description}</p>
                    )}
                    
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-2xl font-bold text-white">
                        {formatPrice(product.price)}
                      </span>
                      <span className="text-sm text-gray-400">
                        Stock: {product.stock}
                      </span>
                    </div>

                    <button
                      onClick={() => {
                        // Si tiene variantes, abrir modal; si no, agregar directamente
                        if ((product.variants?.colors?.length || 0) > 0 || (product.variants?.sizes?.length || 0) > 0) {
                          setSelectedProduct(product)
                          setSelectedColor('')
                          setSelectedSize('')
                          setQuantity(1)
                        } else {
                          addToCart(product)
                        }
                      }}
                      disabled={product.stock === 0}
                      className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      {product.stock === 0 ? 'Sin stock' : ((product.variants?.colors?.length || 0) > 0 || (product.variants?.sizes?.length || 0) > 0) ? 'Ver opciones' : 'Agregar al carrito'}
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </>
        )}
      </main>

      {/* Cart Sidebar */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setCartOpen(false)} />
          <div className="absolute right-0 top-0 h-full w-full max-w-md bg-gray-800 shadow-xl">
            <div className="flex flex-col h-full">
              {/* Cart Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-700">
                <h2 className="text-xl font-bold text-white">Tu Carrito</h2>
                <button
                  onClick={() => setCartOpen(false)}
                  className="text-gray-400 hover:text-white"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Cart Items */}
              <div className="flex-1 overflow-y-auto p-6">
                {cart.length === 0 ? (
                  <div className="text-center py-8">
                    <ShoppingCart className="w-12 h-12 text-gray-500 mx-auto mb-4" />
                    <p className="text-gray-400">Tu carrito está vacío</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cart.map((item) => (
                      <div key={item.product.id} className="flex items-center space-x-4 bg-gray-700/50 p-4 rounded-xl">
                        <div className="w-16 h-16 bg-gray-600 rounded-lg flex items-center justify-center">
                          {item.product.image_url ? (
                            <Image
                              src={item.product.image_url}
                              alt={item.product.name}
                              width={64}
                              height={64}
                              className="object-cover rounded-lg"
                            />
                          ) : (
                            <div className="text-2xl">🍽️</div>
                          )}
                        </div>
                        <div className="flex-1">
                          <h4 className="text-white font-medium">{item.product.name}</h4>
                          <p className="text-gray-400 text-sm">{formatPrice(item.product.price)}</p>
                          <div className="flex items-center space-x-2 mt-2">
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                              className="w-8 h-8 bg-gray-600 text-white rounded-lg flex items-center justify-center hover:bg-gray-500"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="text-white font-medium w-8 text-center">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                              className="w-8 h-8 bg-gray-600 text-white rounded-lg flex items-center justify-center hover:bg-gray-500"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.product.id)}
                          className="text-red-400 hover:text-red-300"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Cart Footer */}
              {cart.length > 0 && (
                <div className="border-t border-gray-700 p-6 space-y-4">
                  {/* Delivery Method */}
                  {store.accepts_delivery && (
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Método de entrega
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => setDeliveryMethod('pickup')}
                          className={`p-3 rounded-xl text-sm font-medium transition-colors ${
                            deliveryMethod === 'pickup'
                              ? 'bg-blue-600 text-white'
                              : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                          }`}
                        >
                          <StoreIcon className="w-4 h-4 mx-auto mb-1" />
                          Retiro en tienda
                        </button>
                        <button
                          onClick={() => setDeliveryMethod('delivery')}
                          className={`p-3 rounded-xl text-sm font-medium transition-colors ${
                            deliveryMethod === 'delivery'
                              ? 'bg-blue-600 text-white'
                              : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                          }`}
                        >
                          <Truck className="w-4 h-4 mx-auto mb-1" />
                          Delivery
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Order Summary */}
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between text-gray-300">
                      <span>Subtotal</span>
                      <span>{formatPrice(subtotal)}</span>
                    </div>
                    {deliveryFee > 0 && (
                      <div className="flex justify-between text-gray-300">
                        <span>Delivery</span>
                        <span>{formatPrice(deliveryFee)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-white font-bold text-lg border-t border-gray-600 pt-2">
                      <span>Total</span>
                      <span>{formatPrice(total)}</span>
                    </div>
                  </div>

                  {/* Payment Methods */}
                  <div className="space-y-3">
                    <p className="text-sm text-gray-300">Métodos de pago disponibles:</p>
                    <div className="flex space-x-2">
                      <div className="flex items-center space-x-1 bg-green-600/20 text-green-400 px-3 py-2 rounded-lg text-xs">
                        <Smartphone className="w-4 h-4" />
                        <span>Yappy</span>
                      </div>
                      <div className="flex items-center space-x-1 bg-blue-600/20 text-blue-400 px-3 py-2 rounded-lg text-xs">
                        <Smartphone className="w-4 h-4" />
                        <span>Nequi</span>
                      </div>
                      <div className="flex items-center space-x-1 bg-purple-600/20 text-purple-400 px-3 py-2 rounded-lg text-xs">
                        <CreditCard className="w-4 h-4" />
                        <span>Tarjeta</span>
                      </div>
                    </div>
                  </div>

                  <button className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-4 rounded-xl font-semibold hover:from-green-700 hover:to-emerald-700 transition-all duration-300 shadow-lg">
                    Proceder al pago
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Modal de Producto con Variantes */}
      {selectedProduct && (
        <div 
          className="fixed inset-0 bg-black/90 z-[9999] flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedProduct(null);
          }}
        >
          <div className="bg-gray-800 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="sticky top-0 bg-gray-800 border-b border-gray-700 p-4 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-white">{selectedProduct.name}</h2>
              <button 
                onClick={() => setSelectedProduct(null)}
                className="w-10 h-10 bg-red-600 hover:bg-red-700 rounded-full flex items-center justify-center transition-colors"
              >
                <span className="text-2xl text-white">×</span>
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* DEBUG: Mostrar datos del producto */}
              <div className="bg-yellow-600/20 border border-yellow-500 rounded p-2 text-sm text-yellow-200">
                <strong>DEBUG:</strong> variants = {JSON.stringify(selectedProduct.variants, null, 2)}
              </div>
              
              {/* Imagen del producto */}
              <div className="relative h-64 bg-gray-700 rounded-xl overflow-hidden">
                {selectedProduct.image_url ? (
                  <Image
                    src={selectedProduct.image_url}
                    alt={selectedProduct.name}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="flex items-center justify-center h-full">
                    <div className="text-6xl">🛍️</div>
                  </div>
                )}
              </div>

              {/* Selectores de Variantes */}
              {selectedProduct.variants?.colors && selectedProduct.variants.colors.length > 0 && (
                <div className="bg-gradient-to-r from-pink-900/20 to-purple-900/20 rounded-xl p-4">
                  <label className="block text-sm font-semibold text-gray-300 mb-3">🎨 Selecciona Color</label>
                  <div className="flex flex-wrap gap-2">
                    {selectedProduct.variants.colors.map((color, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedColor(color.name)}
                        className={`px-4 py-2 rounded-full border-2 font-medium transition-all ${
                          selectedColor === color.name
                            ? 'border-purple-500 bg-purple-600/20 text-purple-300'
                            : 'border-gray-600 bg-gray-700 text-gray-300 hover:border-purple-400'
                        }`}
                      >
                        {color.name} 
                        {color.stock !== undefined && ` (${color.stock})`}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {selectedProduct.variants?.sizes && selectedProduct.variants.sizes.length > 0 && (
                <div className="bg-gradient-to-r from-blue-900/20 to-cyan-900/20 rounded-xl p-4">
                  <label className="block text-sm font-semibold text-gray-300 mb-3">📏 Selecciona Talla</label>
                  <div className="flex flex-wrap gap-2">
                    {selectedProduct.variants.sizes.map((size, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedSize(size.name)}
                        className={`px-4 py-2 rounded-lg border-2 font-medium transition-all ${
                          selectedSize === size.name
                            ? 'border-blue-500 bg-blue-600/20 text-blue-300'
                            : 'border-gray-600 bg-gray-700 text-gray-300 hover:border-blue-400'
                        }`}
                      >
                        {size.name}
                        {size.stock !== undefined && ` (${size.stock})`}
                        {size.price_adjustment > 0 && ` +${formatPrice(size.price_adjustment)}`}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Selector de Cantidad */}
              <div className="bg-gray-700/50 rounded-xl p-4">
                <label className="block text-sm font-medium text-gray-300 mb-2">Cantidad</label>
                <div className="flex items-center justify-center">
                  <input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-32 text-center text-2xl font-bold py-3 px-4 border-2 border-gray-600 bg-gray-800 rounded-lg text-white focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Precio */}
              <div className="text-center py-4 bg-gradient-to-r from-blue-900/20 to-purple-900/20 rounded-xl">
                <div className="text-4xl font-bold text-blue-400 mb-2">
                  {formatPrice(selectedProduct.price)}
                </div>
                <div className="text-sm text-gray-400">
                  {quantity > 1 ? `Precio por unidad (${quantity} unidades)` : 'Precio por unidad'}
                </div>
              </div>

              {/* Botón Agregar al Carrito */}
              <button 
                onClick={() => {
                  // Crear producto con variantes seleccionadas
                  const productWithVariants = {
                    ...selectedProduct,
                    selectedColor,
                    selectedSize,
                    quantity
                  };
                  
                  // Agregar al carrito (usar función existente por ahora)
                  for(let i = 0; i < quantity; i++) {
                    addToCart(selectedProduct);
                  }
                  
                  setSelectedProduct(null);
                  setSelectedColor('');
                  setSelectedSize('');
                  setQuantity(1);
                  
                  toast.success(`${selectedProduct.name} agregado al carrito${selectedColor ? ` (${selectedColor})` : ''}${selectedSize ? ` (${selectedSize})` : ''}`);
                }}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-4 px-6 rounded-xl font-bold text-lg transition-all transform hover:scale-105"
              >
                🛒 Agregar {quantity > 1 ? `${quantity} unidades` : ''} al Carrito
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
