'use client'

import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface Testimonial {
  id: number
  name: string
  location: string
  avatar: string
  message: string
  gradient: string
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "María González",
    location: "Panamá",
    avatar: "M",
    message: "Con ExpresShop lancé mi tienda de ropa en una tarde. Ahora vendo hasta por WhatsApp. ¡Increíble!",
    gradient: "from-pink-400 to-purple-400"
  },
  {
    id: 2,
    name: "Carlos Rodríguez",
    location: "Colombia",
    avatar: "C",
    message: "Mis ventas aumentaron 300% en 2 meses. La integración con paypal me cambió la vida completamente.",
    gradient: "from-blue-400 to-cyan-400"
  },
  {
    id: 3,
    name: "Ana Martínez",
    location: "Costa Rica",
    avatar: "A",
    message: "Desde mi casa manejo toda mi tienda. Mis clientes aman lo fácil que es comprar en mi página.",
    gradient: "from-green-400 to-emerald-400"
  },
  {
    id: 4,
    name: "Diego Herrera",
    location: "México",
    avatar: "D",
    message: "ExpresShop me ayudó a digitalizar mi negocio familiar. Ahora vendemos a todo Latinoamérica.",
    gradient: "from-orange-400 to-red-400"
  },
  {
    id: 5,
    name: "Lucia Santos",
    location: "Argentina",
    avatar: "L",
    message: "La academia me enseñó marketing digital. Pasé de 0 a 50 ventas mensuales en 3 meses.",
    gradient: "from-purple-400 to-pink-400"
  },
  {
    id: 6,
    name: "Roberto Kim",
    location: "Panamá",
    avatar: "R",
    message: "Mi tienda de accesorios tech ahora funciona 24/7. Los pagos automáticos son una maravilla.",
    gradient: "from-indigo-400 to-purple-400"
  }
]

export default function TestimonialCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(false)
      
      setTimeout(() => {
        setCurrentIndex((prevIndex) => 
          prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
        )
        setIsVisible(true)
      }, 300)
    }, 10000) // Change every 10 seconds

    return () => clearInterval(interval)
  }, [])

  const currentTestimonial = testimonials[currentIndex]

  const goToPrevious = () => {
    setIsVisible(false)
    setTimeout(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
      )
      setIsVisible(true)
    }, 300)
  }

  const goToNext = () => {
    setIsVisible(false)
    setTimeout(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
      )
      setIsVisible(true)
    }, 300)
  }

  return (
    <div className="max-w-4xl mx-auto relative">
      <div 
        className={`bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-purple-200/50 transition-all duration-300 ${
          isVisible ? 'opacity-100 transform scale-100' : 'opacity-0 transform scale-95'
        }`}
      >
        <div className="flex items-center justify-center mb-6">
          <div className={`w-16 h-16 bg-gradient-to-r ${currentTestimonial.gradient} rounded-full flex items-center justify-center text-2xl font-bold text-white shadow-lg transition-all duration-500`}>
            {currentTestimonial.avatar}
          </div>
        </div>
        
        <blockquote className="text-xl text-slate-700 mb-4 italic leading-relaxed">
          "{currentTestimonial.message}"
        </blockquote>
        
        <cite className="text-purple-600 font-semibold">
          — {currentTestimonial.name}, {currentTestimonial.location}
        </cite>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={goToPrevious}
        className="absolute left-4 top-16 w-12 h-12 bg-white/5 backdrop-blur-sm rounded-full shadow-lg border border-purple-200/20 hover:bg-white/15 hover:shadow-xl transition-all duration-300 flex items-center justify-center text-purple-600 hover:text-purple-700"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      
      <button
        onClick={goToNext}
        className="absolute right-4 top-16 w-12 h-12 bg-white/5 backdrop-blur-sm rounded-full shadow-lg border border-purple-200/20 hover:bg-white/15 hover:shadow-xl transition-all duration-300 flex items-center justify-center text-purple-600 hover:text-purple-700"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Dots Indicator */}
      <div className="flex justify-center mt-6 space-x-2">
        {testimonials.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setIsVisible(false)
              setTimeout(() => {
                setCurrentIndex(index)
                setIsVisible(true)
              }, 300)
            }}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentIndex 
                ? 'bg-purple-600 w-8' 
                : 'bg-purple-200 hover:bg-purple-400'
            }`}
          />
        ))}
      </div>

      {/* Progress Bar */}
      <div className="mt-4 max-w-xs mx-auto">
        <div className="h-1 bg-purple-100 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-[10000ms] ease-linear"
            style={{
              width: isVisible ? '100%' : '0%',
              transition: isVisible ? 'width 10s linear' : 'width 0.3s ease'
            }}
          />
        </div>
      </div>
    </div>
  )
}
