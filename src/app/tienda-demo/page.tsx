'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ProductCard } from '@/components/ProductCard'
import TechStoreChatbot from '@/components/TechStoreChatbot'

const demoProducts = [
  {
    id: 1,
    name: "iPhone 15 Pro Max",
    price: 1199,
    images: [
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&h=600&fit=crop&crop=center",
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&h=600&fit=crop&crop=center",
      "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=600&h=600&fit=crop&crop=center"
    ],
    description: "El iPhone más avanzado con chip A17 Pro, cámara de 48MP y diseño premium en titanio. Experimenta la velocidad y eficiencia del procesador más avanzado de Apple.",
    specs: [
      "Chip A17 Pro con GPU de 6 núcleos",
      "Cámara principal de 48MP con zoom óptico 5x",
      "Pantalla Super Retina XDR de 6.7 pulgadas",
      "Batería de hasta 29 horas de video",
      "Diseño en titanio con Action Button",
      "Conector USB-C con Thunderbolt 3"
    ]
  },
  {
    id: 2,
    name: "MacBook Pro M3",
    price: 1999,
    images: [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&h=600&fit=crop&crop=center",
      "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=600&h=600&fit=crop&crop=center",
      "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600&h=600&fit=crop&crop=center"
    ],
    description: "Laptop profesional con chip M3 y pantalla Liquid Retina. Rendimiento excepcional para creativos y profesionales que demandan lo mejor.",
    specs: [
      "Chip M3 con CPU de 8 núcleos y GPU de 10 núcleos",
      "Pantalla Liquid Retina XDR de 14 o 16 pulgadas",
      "Hasta 22 horas de batería",
      "Memoria unificada de hasta 128GB",
      "Puertos Thunderbolt 4, HDMI y ranura SDXC",
      "Cámara FaceTime HD 1080p con audio espacial"
    ]
  },
  {
    id: 3,
    name: "AirPods Pro 2da Gen",
    price: 249,
    images: [
      "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=600&h=600&fit=crop&crop=center",
      "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=600&h=600&fit=crop&crop=center",
      "https://images.unsplash.com/photo-1625901926804-5d4227de7313?w=600&h=600&fit=crop&crop=center"
    ],
    description: "Auriculares inalámbricos con cancelación activa de ruido de siguiente nivel. Audio espacial personalizado y hasta 6 horas de reproducción continua.",
    specs: [
      "Cancelación Activa de Ruido mejorada hasta 2x",
      "Audio Espacial Personalizado con seguimiento dinámico",
      "Chip H2 para mayor eficiencia y calidad",
      "Hasta 6h de reproducción (30h con estuche)",
      "Resistente al sudor y agua (IPX4)",
      "Control táctil y detección de uso"
    ]
  },
  {
    id: 4,
    name: "Apple Watch Ultra 2",
    price: 799,
    images: [
      "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=600&h=600&fit=crop&crop=center",
      "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=600&h=600&fit=crop&crop=center",
      "https://images.unsplash.com/photo-1579952363873-27d3bfad9c0d?w=600&h=600&fit=crop&crop=center"
    ],
    description: "El Apple Watch más avanzado y resistente con GPS de precisión dual y batería de hasta 36 horas. Diseñado para aventureros y atletas extremos.",
    specs: [
      "Caja de titanio de 49mm ultra resistente",
      "GPS de precisión dual L1 y L5",
      "Batería de hasta 36 horas de uso normal",
      "Resistencia al agua hasta 100m de profundidad",
      "Botón de Acción personalizable programable",
      "Pantalla Always-On Retina más brillante (3000 nits)"
    ]
  },
  {
    id: 5,
    name: "iPad Pro 12.9\"",
    price: 1099,
    images: [
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&h=600&fit=crop&crop=center",
      "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=600&h=600&fit=crop&crop=center",
      "https://images.unsplash.com/photo-1587033411391-5d9e51cce126?w=600&h=600&fit=crop&crop=center"
    ],
    description: "Tablet profesional con chip M2 y pantalla Liquid Retina XDR. La potencia de una computadora con la versatilidad de un iPad.",
    specs: [
      "Chip M2 con CPU de 8 núcleos y GPU de 10 núcleos",
      "Pantalla Liquid Retina XDR de 12.9 pulgadas",
      "Tecnología ProMotion con tasa de refresco de 120Hz",
      "Compatibilidad con Apple Pencil (2da gen) y Magic Keyboard",
      "Cámara TrueDepth y sistema de cámaras traseras Pro",
      "Conectividad 5G y Wi-Fi 6E"
    ]
  },
  {
    id: 6,
    name: "Mac Studio M2 Ultra",
    price: 3999,
    images: [
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600&h=600&fit=crop&crop=center",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=600&h=600&fit=crop&crop=center",
      "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600&h=600&fit=crop&crop=center"
    ],
    description: "Workstation compacta con el chip M2 Ultra más potente de Apple. Rendimiento extremo para profesionales de video, 3D y desarrollo.",
    specs: [
      "Chip M2 Ultra con CPU de 24 núcleos y GPU de 76 núcleos",
      "Hasta 192GB de memoria unificada",
      "Conectividad: 6x Thunderbolt 4, 10Gb Ethernet",
      "Soporte para hasta 8 pantallas 4K simultáneas",
      "Sistema de refrigeración térmico avanzado",
      "Diseño compacto de aluminio reciclado"
    ]
  }
]

export default function TiendaDemoPage() {
  const [cart, setCart] = useState<any[]>([])
  const [showCart, setShowCart] = useState(false)

  const addToCart = (product: any) => {
    const existingItem = cart.find(item => item.id === product.id)
    if (existingItem) {
      setCart(cart.map(item => 
        item.id === product.id 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ))
    } else {
      setCart([...cart, { ...product, quantity: 1 }])
    }
    setShowCart(true)
    setTimeout(() => setShowCart(false), 2000)
  }

  const getTotalItems = () => cart.reduce((total, item) => total + item.quantity, 0)
  const getTotalPrice = () => cart.reduce((total, item) => total + (item.price * item.quantity), 0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 to-gray-900">
      {/* Header */}
      <header className="bg-slate-900/95 backdrop-blur-sm shadow-2xl border-b border-violet-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                <span className="text-xl">🍎</span>
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
                TechStore Panamá
              </h1>
            </div>
            
            <div className="flex items-center space-x-2 md:space-x-6">
              <button 
                onClick={() => setShowCart(!showCart)}
                className="relative bg-gradient-to-r from-violet-600 to-purple-600 text-white px-3 md:px-4 py-2 rounded-lg hover:shadow-lg hover:shadow-violet-500/25 transition-all duration-300 flex items-center space-x-2 text-sm md:text-base"
              >
                <span>🛒</span>
                <span className="hidden sm:inline">Carrito ({getTotalItems()})</span>
                <span className="sm:hidden">({getTotalItems()})</span>
                {getTotalItems() > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {getTotalItems()}
                  </span>
                )}
              </button>
              
              <Link href="/" className="text-slate-300 hover:text-violet-400 font-medium transition-colors text-sm md:text-base hidden md:inline">
                ← Volver a ExpresShop
              </Link>
              <Link href="/" className="text-slate-300 hover:text-violet-400 font-medium transition-colors text-sm md:hidden">
                ←
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Demo Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="font-medium">
            ✨ Esta es una tienda DEMO creada con ExpresShop - 
            <Link href="/auth/register" className="underline font-bold ml-1">
              ¡Crea la tuya gratis!
            </Link>
          </p>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-violet-900/50 via-blue-900/30 to-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 [background:repeating-linear-gradient(0deg,transparent_0,transparent_2px,rgba(139,92,246,.05)_3px,transparent_4px)]" />
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-violet-300 via-blue-300 to-cyan-300 bg-clip-text text-transparent mb-6">
            Los mejores productos Apple en Panamá
          </h2>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Tecnología de vanguardia con la mejor atención al cliente. 
            Envío gratis a toda la ciudad de Panamá.
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent mb-4">
              Productos Destacados
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Descubre nuestra selección premium con tecnología de última generación
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
            {demoProducts.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product}
                onAddToCart={addToCart}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Cart Sidebar - MOBILE RESPONSIVE */}
      {showCart && (
        <div className="fixed inset-y-0 right-0 w-full md:w-96 bg-white shadow-2xl z-50 transform transition-transform duration-300">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold">Tu Carrito</h3>
              <button 
                onClick={() => setShowCart(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>
            
            {cart.length === 0 ? (
              <p className="text-gray-500">Tu carrito está vacío</p>
            ) : (
              <>
                <div className="space-y-4 mb-6">
                  {cart.map((item) => (
                    <div key={item.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                      <img src={item.image} alt={item.name} className="w-12 h-12 object-cover rounded" />
                      <div className="flex-1">
                        <h4 className="font-medium text-sm">{item.name}</h4>
                        <p className="text-gray-600 text-sm">Cantidad: {item.quantity}</p>
                      </div>
                      <span className="font-semibold">${(item.price * item.quantity).toLocaleString()}</span>
                    </div>
                  ))}
                </div>
                
                <div className="border-t pt-4">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-lg font-semibold">Total:</span>
                    <span className="text-2xl font-bold text-blue-600">
                      ${getTotalPrice().toLocaleString()}
                    </span>
                  </div>
                  
                  <div className="space-y-3">
                    <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                      💳 Pagar con PayPal
                    </button>
                    <button className="w-full bg-yellow-500 text-white py-3 rounded-lg font-semibold hover:bg-yellow-600 transition-colors">
                      📱 Pagar con Yappy
                    </button>
                    <button className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors">
                      💬 Pedir por WhatsApp
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="mb-8">
            <h3 className="text-2xl font-bold mb-4">TechStore Panamá</h3>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Tienda especializada en productos Apple. Servicio autorizado, garantía oficial 
              y atención personalizada en el corazón de la Ciudad de Panamá.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="font-semibold mb-3">📍 Ubicación</h4>
              <p className="text-gray-400">Calle 50, Edificio Global Plaza, Local 15</p>
            </div>
            <div>
              <h4 className="font-semibold mb-3">📞 Contacto</h4>
              <p className="text-gray-400">+507 6020-9991</p>
            </div>
            <div>
              <h4 className="font-semibold mb-3">🕒 Horarios</h4>
              <p className="text-gray-400">Lun-Sáb: 9AM-7PM</p>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-6">
            <div className="bg-blue-600/10 border border-blue-500/20 rounded-lg p-4 mb-4">
              <p className="text-blue-300 font-medium">
                🚀 Esta tienda fue creada con ExpresShop - 
                <Link href="/auth/register" className="underline font-bold">
                  ¡Crea la tuya en minutos!
                </Link>
              </p>
            </div>
            <p className="text-gray-500">© 2025 TechStore Panamá. Creado con ExpresShop.</p>
          </div>
        </div>
      </footer>

      {/* Success notification */}
      {showCart && (
        <div className="fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50">
          ✅ Producto agregado al carrito
        </div>
      )}

      {/* Chatbot */}
      <TechStoreChatbot 
        products={demoProducts}
      />
    </div>
  )
}
