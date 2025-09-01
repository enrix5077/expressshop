'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ProductCard } from '@/components/ProductCard'
import PanaderiaChatbot from '@/components/PanaderiaChatbot'
import { 
  Clock, 
  MapPin, 
  Phone, 
  Heart, 
  Star,
  Wheat,
  Coffee,
  Gift,
  MessageCircle
} from 'lucide-react'

const panaderiProducts = [
  {
    id: 1,
    name: "Pan de Casa Artesanal",
    price: 3.50,
    images: [
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&h=600&fit=crop&crop=center",
      "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=600&h=600&fit=crop&crop=center"
    ],
    description: "Pan artesanal horneado diariamente con ingredientes naturales y receta familiar de más de 30 años. Masa madre tradicional, textura esponjosa y corteza dorada perfecta.",
    category: "Panes",
    specs: [
      "Masa madre natural de 48 horas",
      "Harina de trigo premium",
      "Horneado fresco cada mañana",
      "Sin conservantes artificiales",
      "Peso: 500g aproximadamente"
    ]
  },
  {
    id: 2,
    name: "Torta de Chocolate Premium",
    price: 45.00,
    images: [
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&h=600&fit=crop&crop=center",
      "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=600&h=600&fit=crop&crop=center"
    ],
    description: "Torta de chocolate húmeda con ganache artesanal y decoración personalizada. Perfecta para celebraciones especiales con sabor que conquista corazones.",
    category: "Tortas",
    specs: [
      "Chocolate belga importado",
      "Decoración personalizada incluida",
      "Sirve 12-15 porciones",
      "Disponible en diferentes tamaños",
      "Entrega en 24-48 horas"
    ]
  },
  {
    id: 3,
    name: "Empanadas Caseras Variadas",
    price: 2.25,
    images: [
      "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=600&h=600&fit=crop&crop=center",
      "https://images.unsplash.com/photo-1574653477919-39b1539cf86c?w=600&h=600&fit=crop&center"
    ],
    description: "Empanadas tradicionales con rellenos variados: carne, pollo, queso y verduras. Masa casera dorada y crujiente, rellenos generosos con sazón familiar.",
    category: "Empanadas",
    specs: [
      "Masa casera tradicional",
      "Rellenos: carne, pollo, queso, verduras",
      "Horneadas, no fritas",
      "Tamaño generoso",
      "Disponibles calientes todo el día"
    ]
  },
  {
    id: 4,
    name: "Croissants Franceses",
    price: 4.75,
    images: [
      "https://images.unsplash.com/photo-1555507036-ab794f575995?w=600&h=600&fit=crop&crop=center",
      "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600&h=600&fit=crop&crop=center"
    ],
    description: "Croissants auténticos con técnica francesa tradicional. Hojaldre buttery perfectamente laminado, crujientes por fuera, suaves por dentro.",
    category: "Bollería",
    specs: [
      "Técnica francesa auténtica",
      "Mantequilla premium europea",
      "72 capas de hojaldre",
      "Horneados a pedido",
      "Disponibles: simple, almendras, chocolate"
    ]
  },
  {
    id: 5,
    name: "Tres Leches Tradicional",
    price: 6.50,
    images: [
      "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&h=600&fit=crop&crop=center",
      "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600&h=600&fit=crop&crop=center"
    ],
    description: "El clásico postre latino que nos hace suspirar. Bizcocho esponjoso bañado en tres leches, cubierto con merengue suave y canela. Porción individual perfecta.",
    category: "Postres",
    specs: [
      "Receta tradicional familiar",
      "Leche fresca, condensada y evaporada",
      "Merengue suave artesanal",
      "Porción generosa individual",
      "Refrigerado para frescura óptima"
    ]
  },
  {
    id: 6,
    name: "Pan Dulce Surtido",
    price: 8.00,
    images: [
      "https://images.unsplash.com/photo-1509365390234-33e2eb2c3ebc?w=600&h=600&fit=crop&crop=center",
      "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600&h=600&fit=crop&crop=center"
    ],
    description: "Selección de panes dulces tradicionales: conchas, orejas, cuernitos y más. Perfectos para acompañar el café de la mañana o la merienda familiar.",
    category: "Pan Dulce",
    specs: [
      "6 piezas variadas por paquete",
      "Incluye: conchas, orejas, cuernitos",
      "Masa enriquecida con mantequilla",
      "Toppings tradicionales",
      "Frescos del horno cada día"
    ]
  }
]

const specialties = [
  {
    icon: <Wheat className="w-6 h-6" />,
    title: "Masa Madre Artesanal",
    description: "Fermentación natural de 48 horas para sabor único"
  },
  {
    icon: <Coffee className="w-6 h-6" />,
    title: "Horneado Diario",
    description: "Productos frescos cada mañana desde las 6:00 AM"
  },
  {
    icon: <Heart className="w-6 h-6" />,
    title: "Recetas Familiares",
    description: "Tradición de más de 30 años en repostería casera"
  },
  {
    icon: <Gift className="w-6 h-6" />,
    title: "Pedidos Especiales",
    description: "Tortas personalizadas para tus celebraciones"
  }
]

export default function PanaderiaDemo() {
  const [selectedCategory, setSelectedCategory] = useState('Todos')
  const [isCartOpen, setIsCartOpen] = useState(false)

  const categories = ['Todos', 'Panes', 'Tortas', 'Empanadas', 'Bollería', 'Postres', 'Pan Dulce']

  const filteredProducts = selectedCategory === 'Todos' 
    ? panaderiProducts 
    : panaderiProducts.filter(product => product.category === selectedCategory)

  return (
    <div className="min-h-screen bg-amber-50" style={{ fontFamily: 'Georgia, serif' }}>
      {/* Header */}
      <header className="bg-amber-900 text-amber-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-orange-600 rounded-full flex items-center justify-center">
                <Wheat className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">Panadería Doña María</h1>
                <p className="text-amber-200 text-sm">Tradición familiar desde 1992</p>
              </div>
            </div>
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2 text-amber-200">
                <Clock className="w-4 h-4" />
                <span className="text-sm">6:00 AM - 8:00 PM</span>
              </div>
              <div className="flex items-center space-x-2 text-amber-200">
                <Phone className="w-4 h-4" />
                <span className="text-sm">+505 8888-9999</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-orange-600 to-amber-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <motion.h2 
              className="text-5xl font-bold mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              Pan Artesanal y Repostería Casera
            </motion.h2>
            <motion.p 
              className="text-xl mb-8 max-w-3xl mx-auto opacity-90"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Horneado fresco todos los días con ingredientes premium y el amor de recetas familiares transmitidas por generaciones
            </motion.p>
            <motion.button 
              className="bg-white text-orange-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-amber-50 transition-colors shadow-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Ver Productos del Día
            </motion.button>
          </div>
        </div>
      </section>

      {/* Specialties */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-center text-amber-900 mb-12">
            Nuestras Especialidades
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {specialties.map((specialty, index) => (
              <motion.div 
                key={index}
                className="text-center p-6 rounded-lg bg-amber-50 border border-amber-200"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="w-16 h-16 bg-orange-600 rounded-full flex items-center justify-center mx-auto mb-4 text-white">
                  {specialty.icon}
                </div>
                <h4 className="font-semibold text-amber-900 mb-2">{specialty.title}</h4>
                <p className="text-amber-700 text-sm">{specialty.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-16 bg-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-center text-amber-900 mb-12">
            Nuestros Productos
          </h3>
          
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full font-medium transition-all ${
                  selectedCategory === category
                    ? 'bg-orange-600 text-white shadow-lg'
                    : 'bg-white text-orange-600 hover:bg-orange-50 border border-orange-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <ProductCard 
                  product={product}
                  onAddToCart={(product) => {
                    // Simular agregado al carrito
                    console.log('Agregado al carrito:', product.name)
                    // Aquí iría la lógica real del carrito
                  }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-amber-900 mb-6">
                Sobre Panadería Doña María
              </h3>
              <div className="space-y-4 text-amber-800">
                <p className="text-lg leading-relaxed">
                  Desde 1992, hemos sido el corazón de la comunidad, ofreciendo pan artesanal 
                  y repostería casera con el amor y dedicación que solo una empresa familiar 
                  puede brindar.
                </p>
                <p className="leading-relaxed">
                  Nuestra fundadora, Doña María, comenzó con recetas transmitidas por su abuela, 
                  y hoy sus hijos continúan esa tradición, manteniendo los mismos estándares 
                  de calidad y frescura que nos han caracterizado por más de 30 años.
                </p>
                <div className="flex items-center space-x-4 pt-4">
                  <div className="flex text-orange-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-current" />
                    ))}
                  </div>
                  <span className="text-amber-700 font-medium">
                    Más de 500 familias satisfechas
                  </span>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&h=600&fit=crop&crop=center"
                alt="Interior de panadería"
                className="rounded-lg shadow-xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-orange-600 text-white p-4 rounded-lg shadow-lg">
                <p className="font-semibold">¡Horneamos desde las 5:00 AM!</p>
                <p className="text-sm opacity-90">Pan fresco todos los días</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Location */}
      <section className="py-16 bg-amber-900 text-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-3xl font-bold mb-8">Visítanos</h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <MapPin className="w-6 h-6 text-orange-400 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold mb-1">Dirección</h4>
                    <p className="text-amber-200">
                      Calle Principal #123, Centro<br />
                      Ciudad, País
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Clock className="w-6 h-6 text-orange-400 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold mb-1">Horarios</h4>
                    <div className="text-amber-200 space-y-1">
                      <p>Lunes a Sábado: 6:00 AM - 8:00 PM</p>
                      <p>Domingos: 7:00 AM - 6:00 PM</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Phone className="w-6 h-6 text-orange-400 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold mb-1">Contacto</h4>
                    <div className="text-amber-200 space-y-1">
                      <p>Teléfono: +505 8888-9999</p>
                      <p>WhatsApp: +505 7777-8888</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-3xl font-bold mb-8">Pedidos Especiales</h3>
              <div className="bg-amber-800 rounded-lg p-6">
                <p className="text-amber-100 mb-4">
                  ¿Necesitas una torta personalizada o grandes cantidades para un evento? 
                  ¡Contáctanos con 24-48 horas de anticipación!
                </p>
                <button className="bg-orange-600 text-white px-6 py-3 rounded-lg hover:bg-orange-700 transition-colors flex items-center space-x-2">
                  <MessageCircle className="w-5 h-5" />
                  <span>Solicitar Presupuesto</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-amber-950 text-amber-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="w-8 h-8 bg-orange-600 rounded-full flex items-center justify-center">
              <Wheat className="w-4 h-4 text-white" />
            </div>
            <span className="text-xl font-bold">Panadería Doña María</span>
          </div>
          <p className="text-sm">
            Tradición familiar desde 1992 • Pan artesanal y repostería casera
          </p>
          <p className="text-xs mt-2 opacity-75">
            Creado con ExpressShop AI Site Builder
          </p>
        </div>
      </footer>

      {/* Chatbot */}
      <PanaderiaChatbot products={panaderiProducts} />
    </div>
  )
}
