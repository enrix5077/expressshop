'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import AuthGuard from '@/components/AuthGuard'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const pathname = usePathname()

  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: '📊' },
    { name: 'Productos', href: '/dashboard/products', icon: '📦' },
    { name: 'Shop Creator', href: '/dashboard/ai-builder', icon: '🤖', featured: true },
    { name: 'Mis Tiendas', href: '/dashboard/generated-stores', icon: '🏪' },
    { name: 'Pedidos', href: '/dashboard/orders', icon: '📋' },
    { name: 'Asistente', href: '/dashboard/chatbot', icon: '💬' },
  ]

  return (
    <AuthGuard>
      <div className="flex h-screen bg-gray-900">
        {/* Mobile sidebar overlay */}
        {sidebarOpen && (
          <div 
            className="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden" 
            onClick={() => setSidebarOpen(false)}
          />
        )}
        
        {/* Sidebar */}
        <div className={`
          fixed inset-y-0 left-0 z-50 w-64 bg-gray-800 transform transition-transform duration-200 ease-in-out
          lg:translate-x-0 lg:static lg:inset-0
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}>
          <div className="p-6">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-8">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">⚡</span>
              </div>
              <span className="text-xl font-bold text-white">ExpressShop</span>
            </div>

            {/* Navigation */}
            <nav className="flex flex-col gap-2">
              {navigation.map((item) => {
                const isActive = pathname === item.href
                const isFeatured = (item as any).featured
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setSidebarOpen(false)}
                    className={`
                      flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 text-sm
                      ${isActive 
                        ? 'bg-blue-600/20 text-white border border-blue-500/30' 
                        : isFeatured 
                        ? 'bg-purple-600/10 text-purple-400 border border-purple-500/30 hover:bg-purple-600/20 hover:text-white' 
                        : 'text-gray-400 hover:bg-gray-700/50 hover:text-white'
                      }
                    `}
                  >
                    <span className="text-lg">{item.icon}</span>
                    <span className={isFeatured ? 'font-semibold' : 'font-medium'}>{item.name}</span>
                    {isFeatured && (
                      <span className="bg-purple-500 text-white text-xs px-2 py-0.5 rounded-full font-semibold ml-auto">
                        NEW
                      </span>
                    )}
                  </Link>
                )
              })}
            </nav>

            {/* User info */}
            <div className="mt-auto pt-6">
              <div className="p-4 bg-gray-700 rounded-lg">
                <div className="text-sm text-white font-medium">Mi Cuenta</div>
                <div className="text-xs text-gray-400">Plan Starter</div>
              </div>
            </div>
          </div>
        </div>

        {/* Main content */}
        <div className="flex flex-col flex-1 lg:ml-0">
          {/* Top bar */}
          <div className="bg-gray-800 border-b border-gray-700 px-4 lg:px-8 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden text-gray-400 hover:text-white p-2 -ml-2"
              >
                <Menu className="w-6 h-6" />
              </button>
              <h1 className="text-lg font-semibold text-white">Dashboard</h1>
            </div>
            <Link
              href="/tienda"
              target="_blank"
              className="hidden sm:flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-medium rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all"
            >
              🌟 Ver Mi Tienda
            </Link>
          </div>

          {/* Page content */}
          <main className="flex-1 overflow-auto">
            <div className="p-4 lg:p-8">
              {children}
            </div>
          </main>
        </div>
      </div>
    </AuthGuard>
  )
}
