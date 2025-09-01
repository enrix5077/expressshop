'use client'

import { useState, useEffect } from 'react'
import { 
  Bell, 
  X, 
  ShoppingCart, 
  Package, 
  DollarSign, 
  AlertCircle,
  CheckCircle,
  TrendingUp,
  MessageCircle,
  Star,
  Users,
  Settings
} from 'lucide-react'

interface Notification {
  id: string
  type: 'order' | 'payment' | 'alert' | 'success' | 'message' | 'review' | 'system'
  title: string
  message: string
  timestamp: string
  read: boolean
  icon?: any
  color?: string
  action?: {
    label: string
    href: string
  }
}

export default function NotificationCenter() {
  const [isOpen, setIsOpen] = useState(false)
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [unreadCount, setUnreadCount] = useState(0)

  useEffect(() => {
    // Cargar notificaciones reales del usuario
    const loadRealNotifications = async () => {
      try {
        // Aquí se cargarían las notificaciones reales desde la base de datos
        // Por ahora, solo notificaciones de bienvenida y estado inicial
        const realNotifications: Notification[] = [
          {
            id: 'welcome-1',
            type: 'system',
            title: '¡Bienvenido a tu tienda!',
            message: 'Tu dashboard está listo. Comienza agregando tus primeros productos.',
            timestamp: 'Ahora',
            read: false,
            icon: Settings,
            color: 'from-blue-500 to-purple-600',
            action: {
              label: 'Agregar productos',
              href: '/dashboard/products'
            }
          },
          {
            id: 'setup-store',
            type: 'alert',
            title: 'Configura tu tienda',
            message: 'Personaliza tu tienda con el AI Builder para comenzar a vender.',
            timestamp: 'Hace 5 min',
            read: false,
            icon: Package,
            color: 'from-yellow-500 to-orange-600',
            action: {
              label: 'Usar AI Builder',
              href: '/dashboard/ai-builder'
            }
          }
        ]

        setNotifications(realNotifications)
        setUnreadCount(realNotifications.filter(n => !n.read).length)
      } catch (error) {
        console.error('Error loading notifications:', error)
        setNotifications([])
        setUnreadCount(0)
      }
    }

    loadRealNotifications()

    // TODO: Implementar sistema real de notificaciones push cuando haya ventas reales
    // Este sería el lugar para conectar con websockets o polling a la API real
  }, [])

  // useEffect(() => {
  //   // Solicitar permisos de notificación
  //   if ('Notification' in window && Notification.permission === 'default') {
  //     Notification.requestPermission()
  //   }
  // }, [])

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    )
    setUnreadCount(prev => Math.max(0, prev - 1))
  }

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })))
    setUnreadCount(0)
  }

  const clearAll = () => {
    setNotifications([])
    setUnreadCount(0)
  }

  const getIcon = (notification: Notification) => {
    const Icon = notification.icon || Bell
    return <Icon className="w-5 h-5 text-white" />
  }

  return (
    <>
      {/* Notification Bell */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative bg-white/10 hover:bg-white/20 text-white p-3 rounded-xl transition-all duration-300 border border-white/20"
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
            {unreadCount}
          </span>
        )}
      </button>

      {/* Notification Panel */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/50 z-40"
            onClick={() => setIsOpen(false)}
          />

          {/* Panel */}
          <div className="fixed right-4 top-20 w-96 max-h-[80vh] bg-gradient-to-b from-gray-900 to-gray-800 rounded-2xl shadow-2xl border border-white/20 z-50 overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Bell className="w-5 h-5 text-white" />
                <h3 className="text-white font-semibold">Notificaciones</h3>
                {unreadCount > 0 && (
                  <span className="bg-white/20 text-white text-xs px-2 py-1 rounded-full">
                    {unreadCount} nuevas
                  </span>
                )}
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white hover:bg-white/20 p-1 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Actions */}
            <div className="p-3 bg-gray-800 border-b border-gray-700 flex justify-between">
              <button
                onClick={markAllAsRead}
                className="text-sm text-blue-400 hover:text-blue-300 transition-colors"
              >
                Marcar todas como leídas
              </button>
              <button
                onClick={clearAll}
                className="text-sm text-gray-400 hover:text-gray-300 transition-colors"
              >
                Limpiar todo
              </button>
            </div>

            {/* Notifications List */}
            <div className="overflow-y-auto max-h-[60vh]">
              {notifications.length === 0 ? (
                <div className="p-8 text-center">
                  <Bell className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                  <p className="text-gray-400">No tienes notificaciones</p>
                  <p className="text-gray-500 text-sm mt-2">Cuando tengas ventas reales, aparecerán aquí</p>
                </div>
              ) : (
                <div className="divide-y divide-gray-700">
                  {notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={`p-4 hover:bg-gray-700/50 transition-colors cursor-pointer ${
                        !notification.read ? 'bg-blue-900/20' : ''
                      }`}
                      onClick={() => markAsRead(notification.id)}
                    >
                      <div className="flex items-start space-x-3">
                        <div className={`w-10 h-10 rounded-xl bg-gradient-to-r ${notification.color || 'from-gray-600 to-gray-700'} flex items-center justify-center flex-shrink-0`}>
                          {getIcon(notification)}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <h4 className="text-white font-medium text-sm">
                              {notification.title}
                            </h4>
                            {!notification.read && (
                              <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                            )}
                          </div>
                          <p className="text-gray-400 text-sm mt-1">
                            {notification.message}
                          </p>
                          <div className="flex items-center justify-between mt-2">
                            <span className="text-xs text-gray-500">
                              {notification.timestamp}
                            </span>
                            {notification.action && (
                              <a
                                href={notification.action.href}
                                className="text-xs text-blue-400 hover:text-blue-300 transition-colors"
                                onClick={(e) => e.stopPropagation()}
                              >
                                {notification.action.label} →
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-3 bg-gray-800 border-t border-gray-700">
              <a
                href="/dashboard/notifications"
                className="text-center block text-sm text-blue-400 hover:text-blue-300 transition-colors"
              >
                Ver todas las notificaciones →
              </a>
            </div>
          </div>
        </>
      )}
    </>
  )
}
