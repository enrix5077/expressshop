'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { 
  ShoppingCart, 
  Search, 
  Star, 
  Heart, 
  Share2,
  MapPin,
  Phone,
  Clock,
  Instagram,
  Facebook,
  Twitter,
  Package,
  Shield,
  Truck,
  CreditCard,
  Plus,
  Minus,
  X,
  ShoppingBag,
  Menu,
  Mail
} from 'lucide-react'

interface Product {
  id: string
  name: string
  description: string
  price: number
  originalPrice?: number
  image: string
  category: string
  rating: number
  reviews: number
  inStock: boolean
  badge?: string
}

interface StoreConfig {
  name: string
  description: string
  logo: string
  banner: string
  primaryColor: string
  secondaryColor: string
  accentColor: string
  template: 'modern' | 'classic' | 'minimal' | 'vibrant'
  contact: {
    phone: string
    email: string
    address: string
    hours: string
  }
  social: {
    instagram?: string
    facebook?: string
    twitter?: string
  }
  categories: string[]
}

interface CartItem extends Product {
  quantity: number
}

interface PublicStoreContentProps {
  storeName: string
}

export default function PublicStoreContent({ storeName }: PublicStoreContentProps) {
  const [storeConfig, setStoreConfig] = useState<StoreConfig | null>(null)
  const [products, setProducts] = useState<Product[]>([])
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [cart, setCart] = useState<CartItem[]>([])
  const [showCart, setShowCart] = useState(false)
  const [showMobileMenu, setShowMobileMenu] = useState(false)
  const [sortBy, setSortBy] = useState<'price-asc' | 'price-desc' | 'rating' | 'name'>('name')

  useEffect(() => {
    loadStoreData()
  }, [storeName])

  useEffect(() => {
    filterAndSortProducts()
  }, [products, selectedCategory, searchQuery, sortBy])

  const loadStoreData = async () => {
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const mockConfig: StoreConfig = {
      name: storeName === 'techstore' ? 'TechStore Pro' : 'Mi Tienda Online',
      description: 'La mejor selección de productos de tecnología y electrónica',
      logo: '🛍️',
      banner: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e',
      primaryColor: '#3B82F6',
      secondaryColor: '#8B5CF6',
      accentColor: '#EC4899',
      template: 'modern',
      contact: {
        phone: '+507 6000-0000',
        email: 'info@mitienda.com',
        address: 'Ciudad de Panamá, Panamá',
        hours: 'Lun-Sab: 9AM-8PM'
      },
      social: {
        instagram: '@mitienda',
        facebook: 'mitienda',
        twitter: '@mitienda'
      },
      categories: ['Electrónica', 'Accesorios', 'Computadoras', 'Audio', 'Gaming', 'Ofertas']
    }

    const mockProducts: Product[] = [
      {
        id: '1',
        name: 'iPhone 15 Pro Max',
        description: 'El iPhone más avanzado con chip A17 Pro',
        price: 1299,
        originalPrice: 1499,
        image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569',
        category: 'Electrónica',
        rating: 4.8,
        reviews: 234,
        inStock: true,
        badge: 'Nuevo'
      },
      {
        id: '2',
        name: 'MacBook Pro M3',
        description: 'Potencia profesional con el chip M3',
        price: 2499,
        image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8',
        category: 'Computadoras',
        rating: 4.9,
        reviews: 156,
        inStock: true,
        badge: 'Más Vendido'
      },
      {
        id: '3',
        name: 'AirPods Pro 2',
        description: 'Cancelación activa de ruido',
        price: 249,
        originalPrice: 299,
        image: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434',
        category: 'Audio',
        rating: 4.7,
        reviews: 432,
        inStock: true,
        badge: 'Oferta'
      },
      {
        id: '4',
        name: 'iPad Pro 12.9"',
        description: 'La tablet más potente',
        price: 1099,
        image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0',
        category: 'Electrónica',
        rating: 4.8,
        reviews: 89,
        inStock: true
      },
      {
        id: '5',
        name: 'Apple Watch Ultra 2',
        description: 'El smartwatch más resistente',
        price: 799,
        originalPrice: 899,
        image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12',
        category: 'Accesorios',
        rating: 4.6,
        reviews: 178,
        inStock: true,
        badge: 'Popular'
      },
      {
        id: '6',
        name: 'PlayStation 5',
        description: 'Consola de última generación',
        price: 499,
        image: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3',
        category: 'Gaming',
        rating: 4.9,
        reviews: 567,
        inStock: false,
        badge: 'Agotado'
      }
    ]

    setStoreConfig(mockConfig)
    setProducts(mockProducts)
    setFilteredProducts(mockProducts)
    setLoading(false)
  }

  const filterAndSortProducts = () => {
    let filtered = [...products]

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(p => p.category === selectedCategory)
    }

    if (searchQuery) {
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    switch (sortBy) {
      case 'price-asc':
        filtered.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        filtered.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating)
        break
      case 'name':
        filtered.sort((a, b) => a.name.localeCompare(b.name))
        break
    }

    setFilteredProducts(filtered)
  }

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id)
      if (existing) {
        return prev.map(item => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [...prev, { ...product, quantity: 1 }]
    })
    setShowCart(true)
    setTimeout(() => setShowCart(false), 3000)
  }

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      setCart(prev => prev.filter(item => item.id !== productId))
    } else {
      setCart(prev => prev.map(item => 
        item.id === productId ? { ...item, quantity } : item
      ))
    }
  }

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0)
  }

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-400">Cargando tienda...</p>
        </div>
      </div>
    )
  }

  if (!storeConfig) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-white mb-4">Tienda no encontrada</h1>
          <p className="text-gray-400">La tienda que buscas no existe o fue desactivada.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-gray-900/95 backdrop-blur-md border-b border-gray-800">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowMobileMenu(!showMobileMenu)}
                className="lg:hidden text-gray-400 hover:text-white"
              >
                <Menu className="w-6 h-6" />
              </button>
              <Link href="/" className="flex items-center space-x-2">
                <span className="text-2xl">{storeConfig.logo}</span>
                <span className="text-xl font-bold text-white">{storeConfig.name}</span>
              </Link>
            </div>

            <div className="hidden md:flex flex-1 max-w-xl mx-8">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Buscar productos..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-gray-800 text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <button className="text-gray-400 hover:text-white hidden md:block">
                <Heart className="w-6 h-6" />
              </button>
              <button 
                onClick={() => setShowCart(!showCart)}
                className="relative text-gray-400 hover:text-white"
              >
                <ShoppingCart className="w-6 h-6" />
                {getTotalItems() > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {getTotalItems()}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Banner */}
      <section className="relative h-64 md:h-96 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${storeConfig.banner})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent"></div>
        </div>
        <div className="relative container mx-auto px-4 h-full flex items-center">
          <div className="max-w-2xl">
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {storeConfig.description}
            </h1>
            <div className="flex flex-wrap gap-2">
              <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm">
                ✓ Envío Gratis +$50
              </span>
              <span className="bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full text-sm">
                ✓ Garantía Extendida
              </span>
              <span className="bg-purple-500/20 text-purple-400 px-3 py-1 rounded-full text-sm">
                ✓ Pago Seguro
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Categorías y Filtros */}
      <section className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center space-x-2 overflow-x-auto pb-2">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-2 rounded-xl whitespace-nowrap transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                  : 'bg-gray-800 text-gray-400 hover:text-white'
              }`}
            >
              Todos
            </button>
            {storeConfig.categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl whitespace-nowrap transition-colors ${
                  selectedCategory === cat
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                    : 'bg-gray-800 text-gray-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="px-4 py-2 bg-gray-800 text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="name">Nombre</option>
            <option value="price-asc">Precio: Menor a Mayor</option>
            <option value="price-desc">Precio: Mayor a Menor</option>
            <option value="rating">Mejor Valorados</option>
          </select>
        </div>
      </section>

      {/* Productos */}
      <section className="container mx-auto px-4 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <div key={product.id} className="bg-gray-800/50 rounded-2xl overflow-hidden group hover:shadow-2xl transition-all duration-300">
              <div className="relative h-64 overflow-hidden bg-gray-700">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {product.badge && (
                  <span className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold ${
                    product.badge === 'Nuevo' ? 'bg-green-500 text-white' :
                    product.badge === 'Oferta' ? 'bg-red-500 text-white' :
                    product.badge === 'Agotado' ? 'bg-gray-600 text-gray-200' :
                    product.badge === 'Popular' ? 'bg-purple-500 text-white' :
                    'bg-blue-500 text-white'
                  }`}>
                    {product.badge}
                  </span>
                )}
              </div>

              <div className="p-4">
                <h3 className="text-white font-semibold text-lg mb-1">{product.name}</h3>
                <p className="text-gray-400 text-sm mb-3 line-clamp-2">{product.description}</p>
                
                <div className="flex items-center space-x-2 mb-3">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(product.rating)
                            ? 'text-yellow-400 fill-yellow-400'
                            : 'text-gray-600'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-gray-400 text-sm">({product.reviews})</span>
                </div>

                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="text-2xl font-bold text-white">${product.price}</span>
                    {product.originalPrice && (
                      <span className="text-gray-500 line-through ml-2">${product.originalPrice}</span>
                    )}
                  </div>
                  {product.originalPrice && (
                    <span className="bg-red-500/20 text-red-400 px-2 py-1 rounded text-xs">
                      -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                    </span>
                  )}
                </div>

                <button
                  onClick={() => addToCart(product)}
                  disabled={!product.inStock}
                  className={`w-full py-3 rounded-xl font-medium transition-all duration-300 flex items-center justify-center space-x-2 ${
                    product.inStock
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white'
                      : 'bg-gray-700 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  <ShoppingCart className="w-5 h-5" />
                  <span>{product.inStock ? 'Agregar al Carrito' : 'Agotado'}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Carrito Lateral */}
      <div className={`fixed right-0 top-0 h-full w-full md:w-96 bg-gray-900 z-50 transform transition-transform duration-300 ${
        showCart ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="h-full flex flex-col">
          <div className="flex items-center justify-between p-4 border-b border-gray-800">
            <h2 className="text-xl font-bold text-white flex items-center">
              <ShoppingCart className="w-6 h-6 mr-2" />
              Mi Carrito ({getTotalItems()})
            </h2>
            <button
              onClick={() => setShowCart(false)}
              className="text-gray-400 hover:text-white"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4">
            {cart.length === 0 ? (
              <div className="text-center py-8">
                <ShoppingBag className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400">Tu carrito está vacío</p>
              </div>
            ) : (
              <div className="space-y-4">
                {cart.map(item => (
                  <div key={item.id} className="bg-gray-800 rounded-xl p-4">
                    <div className="flex items-start space-x-4">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h4 className="text-white font-medium">{item.name}</h4>
                        <p className="text-2xl font-bold text-white mt-1">${item.price}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-8 h-8 bg-gray-700 rounded-lg flex items-center justify-center text-gray-400 hover:text-white"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="text-white font-medium w-8 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 bg-gray-700 rounded-lg flex items-center justify-center text-gray-400 hover:text-white"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      <span className="text-xl font-bold text-white">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {cart.length > 0 && (
            <div className="border-t border-gray-800 p-4 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Subtotal</span>
                <span className="text-2xl font-bold text-white">${getTotalPrice().toFixed(2)}</span>
              </div>
              <button className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white py-3 rounded-xl font-medium transition-all duration-300 flex items-center justify-center space-x-2">
                <CreditCard className="w-5 h-5" />
                <span>Proceder al Pago</span>
              </button>
              <button
                onClick={() => setShowCart(false)}
                className="w-full bg-gray-800 hover:bg-gray-700 text-white py-3 rounded-xl font-medium transition-all duration-300"
              >
                Seguir Comprando
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Features */}
      <section className="bg-gray-800/50 border-t border-gray-800">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="flex items-center space-x-3">
              <Truck className="w-8 h-8 text-blue-400" />
              <div>
                <h4 className="text-white font-semibold">Envío Gratis</h4>
                <p className="text-gray-400 text-sm">En compras +$50</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Shield className="w-8 h-8 text-green-400" />
              <div>
                <h4 className="text-white font-semibold">Compra Segura</h4>
                <p className="text-gray-400 text-sm">SSL Encriptado</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Package className="w-8 h-8 text-purple-400" />
              <div>
                <h4 className="text-white font-semibold">Garantía</h4>
                <p className="text-gray-400 text-sm">30 días de devolución</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <CreditCard className="w-8 h-8 text-yellow-400" />
              <div>
                <h4 className="text-white font-semibold">Pagos Flexibles</h4>
                <p className="text-gray-400 text-sm">Múltiples métodos</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-gray-800 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                <span className="text-2xl mr-2">{storeConfig.logo}</span>
                {storeConfig.name}
              </h3>
              <p className="text-gray-400 mb-4">{storeConfig.description}</p>
              <div className="flex space-x-4">
                {storeConfig.social.instagram && (
                  <a href="#" className="text-gray-400 hover:text-white">
                    <Instagram className="w-5 h-5" />
                  </a>
                )}
                {storeConfig.social.facebook && (
                  <a href="#" className="text-gray-400 hover:text-white">
                    <Facebook className="w-5 h-5" />
                  </a>
                )}
                {storeConfig.social.twitter && (
                  <a href="#" className="text-gray-400 hover:text-white">
                    <Twitter className="w-5 h-5" />
                  </a>
                )}
              </div>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Contacto</h4>
              <div className="space-y-2 text-gray-400">
                <p className="flex items-center">
                  <Phone className="w-4 h-4 mr-2" />
                  {storeConfig.contact.phone}
                </p>
                <p className="flex items-center">
                  <Mail className="w-4 h-4 mr-2" />
                  {storeConfig.contact.email}
                </p>
                <p className="flex items-center">
                  <MapPin className="w-4 h-4 mr-2" />
                  {storeConfig.contact.address}
                </p>
                <p className="flex items-center">
                  <Clock className="w-4 h-4 mr-2" />
                  {storeConfig.contact.hours}
                </p>
              </div>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Powered by</h4>
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 rounded-xl">
                <h5 className="text-white font-bold mb-2">ExpressShop</h5>
                <p className="text-white/90 text-sm mb-3">Crea tu propia tienda online en minutos</p>
                <Link 
                  href="/"
                  className="inline-block bg-white text-gray-900 px-4 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors"
                >
                  Crear Mi Tienda
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-400">
            <p>© 2024 {storeConfig.name} • Vende fácil, sueña grande 💙</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
