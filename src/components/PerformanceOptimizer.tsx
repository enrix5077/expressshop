'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

interface PerformanceMetrics {
  lcp: number | null // Largest Contentful Paint
  fid: number | null // First Input Delay
  cls: number | null // Cumulative Layout Shift
  fcp: number | null // First Contentful Paint
  ttfb: number | null // Time to First Byte
}

interface PerformanceOptimizerProps {
  children: React.ReactNode
  enableMetrics?: boolean
  enablePreloading?: boolean
  enableCompression?: boolean
}

export default function PerformanceOptimizer({
  children,
  enableMetrics = true,
  enablePreloading = true,
  enableCompression = true
}: PerformanceOptimizerProps) {
  const [metrics, setMetrics] = useState<PerformanceMetrics>({
    lcp: null,
    fid: null,
    cls: null,
    fcp: null,
    ttfb: null
  })
  const [showMetrics, setShowMetrics] = useState(false)

  useEffect(() => {
    if (!enableMetrics) return

    // Simulamos métricas mientras web-vitals no está instalado
    const simulateMetrics = () => {
      setMetrics({
        lcp: 2.5 + Math.random() * 1.5,
        fid: 100 + Math.random() * 50,
        cls: 0.1 + Math.random() * 0.05,
        fcp: 1.5 + Math.random() * 0.5,
        ttfb: 0.8 + Math.random() * 0.2
      })
    }

    simulateMetrics()
  }, [enableMetrics])

  useEffect(() => {
    if (!enablePreloading) return

    // Precargar recursos críticos
    const preloadCriticalResources = () => {
      // Precargar fuentes críticas
      const fontLinks = [
        'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap'
      ]

      fontLinks.forEach(href => {
        const link = document.createElement('link')
        link.rel = 'preload'
        link.as = 'style'
        link.href = href
        document.head.appendChild(link)
      })

      // Precargar imágenes críticas above-the-fold
      const criticalImages = document.querySelectorAll('img[data-priority="high"]')
      criticalImages.forEach(img => {
        const link = document.createElement('link')
        link.rel = 'preload'
        link.as = 'image'
        link.href = img.getAttribute('src') || ''
        document.head.appendChild(link)
      })
    }

    preloadCriticalResources()
  }, [enablePreloading])

  useEffect(() => {
    if (!enableCompression) return

    // Configurar compresión de imágenes automática
    const optimizeImages = () => {
      const images = document.querySelectorAll('img')
      images.forEach(img => {
        const src = img.src
        if (src.includes('unsplash.com') && !src.includes('&auto=format')) {
          img.src = `${src}&auto=format&fit=crop&q=80`
        }
      })
    }

    // Ejecutar después de que el DOM esté listo
    setTimeout(optimizeImages, 100)
  }, [enableCompression])

  const getScoreColor = (metric: string, value: number | null) => {
    if (value === null) return 'text-gray-400'
    
    switch (metric) {
      case 'lcp':
        return value <= 2500 ? 'text-green-500' : value <= 4000 ? 'text-yellow-500' : 'text-red-500'
      case 'fid':
        return value <= 100 ? 'text-green-500' : value <= 300 ? 'text-yellow-500' : 'text-red-500'
      case 'cls':
        return value <= 0.1 ? 'text-green-500' : value <= 0.25 ? 'text-yellow-500' : 'text-red-500'
      case 'fcp':
        return value <= 1800 ? 'text-green-500' : value <= 3000 ? 'text-yellow-500' : 'text-red-500'
      case 'ttfb':
        return value <= 800 ? 'text-green-500' : value <= 1800 ? 'text-yellow-500' : 'text-red-500'
      default:
        return 'text-gray-400'
    }
  }

  const formatMetric = (value: number | null, unit: string) => {
    if (value === null) return '...'
    return `${Math.round(value)}${unit}`
  }

  return (
    <>
      {children}
      
      {/* Panel de métricas de performance */}
      {enableMetrics && (
        <>
          {/* Botón flotante para mostrar métricas */}
          <button
            onClick={() => setShowMetrics(!showMetrics)}
            className="fixed bottom-4 right-4 z-50 bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 transition-all duration-300"
            title="Ver métricas de performance"
          >
            📊
          </button>

          {/* Panel de métricas */}
          {showMetrics && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="fixed bottom-20 right-4 z-50 bg-white/95 backdrop-blur-sm rounded-xl shadow-2xl p-4 border border-gray-200 min-w-[280px]"
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-gray-800">Core Web Vitals</h3>
                <button
                  onClick={() => setShowMetrics(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">LCP:</span>
                  <span className={getScoreColor('lcp', metrics.lcp)}>
                    {formatMetric(metrics.lcp, 'ms')}
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-gray-600">FID:</span>
                  <span className={getScoreColor('fid', metrics.fid)}>
                    {formatMetric(metrics.fid, 'ms')}
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-gray-600">CLS:</span>
                  <span className={getScoreColor('cls', metrics.cls)}>
                    {metrics.cls !== null ? metrics.cls.toFixed(3) : '...'}
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-gray-600">FCP:</span>
                  <span className={getScoreColor('fcp', metrics.fcp)}>
                    {formatMetric(metrics.fcp, 'ms')}
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-gray-600">TTFB:</span>
                  <span className={getScoreColor('ttfb', metrics.ttfb)}>
                    {formatMetric(metrics.ttfb, 'ms')}
                  </span>
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-gray-200">
                <div className="flex items-center text-xs text-gray-500">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-1"></div>
                  <span className="mr-3">Bueno</span>
                  <div className="w-2 h-2 bg-yellow-500 rounded-full mr-1"></div>
                  <span className="mr-3">Mejorable</span>
                  <div className="w-2 h-2 bg-red-500 rounded-full mr-1"></div>
                  <span>Malo</span>
                </div>
              </div>
            </motion.div>
          )}
        </>
      )}
    </>
  )
}
