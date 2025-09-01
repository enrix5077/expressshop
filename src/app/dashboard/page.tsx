'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { 
  TrendingUp, 
  ShoppingCart, 
  DollarSign, 
  Users, 
  Package, 
  Eye,
  Calendar,
  Bell,
  ArrowUpRight,
  ArrowDownRight,
  Activity,
  CreditCard,
  RefreshCw,
  Zap,
  Award,
  Target,
  ShoppingBag
} from 'lucide-react'
import NotificationCenter from '@/components/NotificationCenter'
import DashboardCharts from '@/components/DashboardCharts'

interface DashboardStats {
  totalSales: number
  totalOrders: number
  totalProducts: number
  totalCustomers: number
  salesGrowth: number
  ordersGrowth: number
  recentOrders: Array<{
    id: string
    customer: string
    amount: number
    status: string
    date: string
  }>
  salesData: Array<{
    day: string
    sales: number
  }>
}

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [showCharts, setShowCharts] = useState(false)

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        // Importar Supabase client
        const { createSupabaseClient } = await import('@/lib/supabase')
        const supabase = createSupabaseClient()

        // Obtener datos reales del usuario actual
        const { data: { user } } = await supabase.auth.getUser()
        if (!user) {
          setLoading(false)
          return
        }

        // Consultar órdenes reales
        const { data: orders } = await supabase
          .from('orders')
          .select('*')
          .eq('user_id', user.id)

        // Consultar productos reales
        const { data: products } = await supabase
          .from('products')
          .select('*')
          .eq('store_id', user.id) // Usar el ID real del usuario autenticado

        // Calcular estadísticas reales
        const totalOrders = orders?.length || 0
        const totalProducts = products?.length || 0
        const totalSales = orders?.reduce((sum, order) => sum + (order.total || 0), 0) || 0
        const totalCustomers = new Set(orders?.map(order => order.customer_email)).size || 0

        const realData: DashboardStats = {
          totalSales: totalSales,
          totalOrders: totalOrders,
          totalProducts: totalProducts,
          totalCustomers: totalCustomers,
          salesGrowth: 0, // No hay datos históricos aún
          ordersGrowth: 0, // No hay datos históricos aún
          recentOrders: orders?.slice(-3).map(order => ({
            id: `#${order.id.slice(-4)}`,
            customer: order.customer_email || 'Cliente',
            amount: order.total || 0,
            status: order.status || 'Pendiente',
            date: new Date(order.created_at).toLocaleDateString()
          })) || [],
          salesData: [
            { day: 'Lun', sales: 0 },
            { day: 'Mar', sales: 0 },
            { day: 'Mie', sales: 0 },
            { day: 'Jue', sales: 0 },
            { day: 'Vie', sales: 0 },
            { day: 'Sab', sales: 0 },
            { day: 'Dom', sales: 0 }
          ]
        }
        
        setStats(realData)
      } catch (error) {
        console.error('Error cargando datos del dashboard:', error)
        // Datos vacíos en caso de error
        setStats({
          totalSales: 0,
          totalOrders: 0,
          totalProducts: 0,
          totalCustomers: 0,
          salesGrowth: 0,
          ordersGrowth: 0,
          recentOrders: [],
          salesData: [
            { day: 'Lun', sales: 0 },
            { day: 'Mar', sales: 0 },
            { day: 'Mie', sales: 0 },
            { day: 'Jue', sales: 0 },
            { day: 'Vie', sales: 0 },
            { day: 'Sab', sales: 0 },
            { day: 'Dom', sales: 0 }
          ]
        })
      }
      setLoading(false)
    }

    loadDashboardData()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-gray-700 rounded w-1/3"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-32 bg-gray-700 rounded-2xl"></div>
              ))}
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 h-80 bg-gray-700 rounded-2xl"></div>
              <div className="h-80 bg-gray-700 rounded-2xl"></div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">Dashboard Analytics</h1>
            {stats && (stats?.totalProducts || 0) > 0 && (
              <p className="text-gray-400">
                Tienda: <span className="text-blue-400 font-semibold">
                  {/* El nombre se asignará cuando se publique la primera tienda */}
                  Tu tienda está configurándose...
                </span>
              </p>
            )}
          </div>
          <div className="flex items-center space-x-4 mt-4 sm:mt-0">
            <div className="flex items-center space-x-2 bg-white/10 rounded-xl px-4 py-2">
              <Calendar className="w-4 h-4 text-gray-400" />
              <span className="text-gray-300 text-sm">Últimos 7 días</span>
            </div>
            <NotificationCenter />
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-white" />
              </div>
              <div className={`flex items-center space-x-1 ${stats!.salesGrowth > 0 ? 'text-green-400' : 'text-red-400'}`}>
                {stats!.salesGrowth > 0 ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                <span className="text-sm font-medium">{Math.abs(stats!.salesGrowth)}%</span>
              </div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white">${stats!.totalSales.toLocaleString()}</div>
              <div className="text-gray-400 text-sm">Ventas Totales</div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                <ShoppingCart className="w-6 h-6 text-white" />
              </div>
              <div className={`flex items-center space-x-1 ${stats!.ordersGrowth > 0 ? 'text-green-400' : 'text-red-400'}`}>
                {stats!.ordersGrowth > 0 ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                <span className="text-sm font-medium">{Math.abs(stats!.ordersGrowth)}%</span>
              </div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white">{stats!.totalOrders}</div>
              <div className="text-gray-400 text-sm">Pedidos</div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-600 rounded-xl flex items-center justify-center">
                <Package className="w-6 h-6 text-white" />
              </div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white">{stats!.totalProducts}</div>
              <div className="text-gray-400 text-sm">Productos</div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white">{stats!.totalCustomers}</div>
              <div className="text-gray-400 text-sm">Clientes</div>
            </div>
          </div>
        </div>

        {/* Advanced Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 backdrop-blur-md rounded-xl p-4 border border-purple-500/30">
            <div className="flex items-center justify-between mb-2">
              <Zap className="w-5 h-5 text-purple-400" />
              <span className="text-xs text-green-400">+23%</span>
            </div>
            <div className="text-xl font-bold text-white">98.5%</div>
            <div className="text-xs text-gray-400">Uptime</div>
          </div>
          
          <div className="bg-gradient-to-r from-blue-600/20 to-cyan-600/20 backdrop-blur-md rounded-xl p-4 border border-blue-500/30">
            <div className="flex items-center justify-between mb-2">
              <Activity className="w-5 h-5 text-blue-400" />
              <span className="text-xs text-gray-400">{(stats?.totalOrders || 0) === 0 ? 'Sin reseñas' : 'Activo'}</span>
            </div>
            <div className="text-xl font-bold text-white">{(stats?.totalOrders || 0) === 0 ? '--' : '5.0'}</div>
            <div className="text-xs text-gray-400">Rating Promedio</div>
          </div>
          
          <div className="bg-gradient-to-r from-green-600/20 to-emerald-600/20 backdrop-blur-md rounded-xl p-4 border border-green-500/30">
            <div className="flex items-center justify-between mb-2">
              <RefreshCw className="w-5 h-5 text-green-400" />
              <span className="text-xs text-gray-400">{(stats?.totalOrders || 0) === 0 ? 'Sin datos' : 'Excelente'}</span>
            </div>
            <div className="text-xl font-bold text-white">0%</div>
            <div className="text-xs text-gray-400">Tasa de Devolución</div>
          </div>
          
          <Link href="/dashboard/analytics" className="bg-gradient-to-r from-orange-600/20 to-red-600/20 backdrop-blur-md rounded-xl p-4 border border-orange-500/30 block hover:from-orange-500/30 hover:to-red-500/30 transition-all duration-300 cursor-pointer">
            <div className="flex items-center justify-between mb-2">
              <TrendingUp className="w-5 h-5 text-orange-400" />
              <span className="text-xs text-blue-400">{(stats?.totalOrders || 0) > 0 ? 'Ver ranking' : 'Próximamente'}</span>
            </div>
            <div className="text-xl font-bold text-white">
              {(stats?.totalOrders || 0) === 0 ? '--' : 'Top 5'}
            </div>
            <div className="text-xs text-gray-400">Productos Más Vendidos</div>
          </Link>
        </div>

        {/* Toggle Charts Button */}
        <div className="flex justify-center mb-6">
          <button
            onClick={() => setShowCharts(!showCharts)}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 py-3 rounded-xl transition-all duration-300 flex items-center space-x-2 shadow-lg"
          >
            <Activity className="w-5 h-5" />
            <span>{showCharts ? 'Ocultar' : 'Mostrar'} Análisis Avanzado</span>
          </button>
        </div>

        {/* Advanced Charts */}
        {showCharts && (
          <div className="mb-8 animate-fadeIn">
            <DashboardCharts />
          </div>
        )}

        {/* Personal Achievement Center */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* My Personal Journey */}
          <div className="lg:col-span-2 bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-white flex items-center">
                <Target className="w-5 h-5 mr-2 text-blue-400" />
                Mi Progreso Personal
              </h3>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                <span className="text-xs text-gray-400">Actualizado</span>
              </div>
            </div>
            
            {/* Personal Achievements Timeline */}
            <div className="space-y-4">
              {/* Sales Achievement */}
              {stats?.totalSales && stats.totalSales > 0 ? (
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full mt-2 animate-ping"></div>
                  <div className="flex-1">
                    <div className="bg-gradient-to-r from-green-600/20 to-emerald-600/20 rounded-xl p-3 border border-green-500/30">
                      <div className="flex items-center justify-between">
                        <span className="text-white font-medium text-sm">🎉 ¡Increíble logro!</span>
                        <span className="text-xs text-gray-400">Reciente</span>
                      </div>
                      <p className="text-gray-400 text-xs mt-1">Has generado ${stats?.totalSales?.toLocaleString() || '0'} en ventas totales</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 animate-pulse"></div>
                  <div className="flex-1">
                    <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-xl p-3 border border-blue-500/30">
                      <div className="flex items-center justify-between">
                        <span className="text-white font-medium text-sm">🚀 ¡Comienza tu aventura!</span>
                        <span className="text-xs text-gray-400">Motivación</span>
                      </div>
                      <p className="text-gray-400 text-xs mt-1">Tu primera venta está a solo unos clics de distancia</p>
                    </div>
                  </div>
                </div>
              )}
              
              {/* Products Achievement */}
              {stats?.totalProducts && stats.totalProducts > 0 ? (
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-purple-400 rounded-full mt-2"></div>
                  <div className="flex-1">
                    <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-xl p-3 border border-purple-500/30">
                      <div className="flex items-center justify-between">
                        <span className="text-white font-medium text-sm">📦 Catálogo en crecimiento</span>
                        <span className="text-xs text-gray-400">Progreso</span>
                      </div>
                      <p className="text-gray-400 text-xs mt-1">¡Excelente! Tienes {stats?.totalProducts || 0} productos en tu tienda</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2"></div>
                  <div className="flex-1">
                    <div className="bg-gradient-to-r from-yellow-600/20 to-orange-600/20 rounded-xl p-3 border border-yellow-500/30">
                      <div className="flex items-center justify-between">
                        <span className="text-white font-medium text-sm">🎯 ¡Hora de crear!</span>
                        <span className="text-xs text-gray-400">Siguiente paso</span>
                      </div>
                      <p className="text-gray-400 text-xs mt-1">Agrega tu primer producto y comienza a vender</p>
                    </div>
                  </div>
                </div>
              )}
              
              {/* Orders Achievement */}
              {stats?.totalOrders && stats.totalOrders > 0 ? (
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2"></div>
                  <div className="flex-1">
                    <div className="bg-gradient-to-r from-yellow-600/20 to-orange-600/20 rounded-xl p-3 border border-yellow-500/30">
                      <div className="flex items-center justify-between">
                        <span className="text-white font-medium text-sm">🏆 ¡Emprendedor en acción!</span>
                        <span className="text-xs text-gray-400">Logro</span>
                      </div>
                      <p className="text-gray-400 text-xs mt-1">Has completado {stats?.totalOrders || 0} {(stats?.totalOrders || 0) === 1 ? 'pedido' : 'pedidos'} con éxito</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full mt-2"></div>
                  <div className="flex-1">
                    <div className="bg-gradient-to-r from-green-600/20 to-emerald-600/20 rounded-xl p-3 border border-green-500/30">
                      <div className="flex items-center justify-between">
                        <span className="text-white font-medium text-sm">💪 ¡Prepárate para vender!</span>
                        <span className="text-xs text-gray-400">Motivación</span>
                      </div>
                      <p className="text-gray-400 text-xs mt-1">Cada gran negocio comenzó con su primera venta</p>
                    </div>
                  </div>
                </div>
              )}
              
              {/* Progress Goal */}
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-400 rounded-full mt-2"></div>
                <div className="flex-1">
                  <div className="bg-gradient-to-r from-blue-600/20 to-cyan-600/20 rounded-xl p-3 border border-blue-500/30">
                    <div className="flex items-center justify-between">
                      <span className="text-white font-medium text-sm">🎯 Tu progreso</span>
                      <span className="text-xs text-gray-400">{Math.min((stats?.totalProducts || 0) * 10, 100)}% completado</span>
                    </div>
                    <p className="text-gray-400 text-xs mt-1">
                      {(stats?.totalProducts || 0) === 0 ? 'Comienza agregando tu primer producto' : 
                       (stats?.totalProducts || 0) < 10 ? `${10 - (stats?.totalProducts || 0)} productos más para completar tu catálogo básico` :
                       'Catálogo básico completado. ¡Sigue creciendo!'}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* My Personal Stats */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-white flex items-center">
                <Award className="w-5 h-5 mr-2 text-yellow-400" />
                Mis Logros
              </h3>
              <div className="text-blue-400 text-xs">Nivel: Emprendedor</div>
            </div>
            
            <div className="space-y-4">
              {/* Personal Best Day */}
              <div className="bg-gradient-to-r from-yellow-600/20 to-orange-600/20 rounded-xl p-3 border border-yellow-500/30">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-yellow-400 font-medium">🌟 Total en Ventas</span>
                  <span className="text-xs text-gray-400">{(stats?.totalSales || 0) > 0 ? 'Record personal' : 'Esperando'}</span>
                </div>
                <div className="text-white font-medium">Ingresos Totales</div>
                <div className="text-2xl font-bold text-white mt-1">${(stats?.totalSales || 0).toLocaleString()}</div>
                <div className="w-full bg-gray-700 rounded-full h-2 mt-2">
                  <div className="bg-gradient-to-r from-yellow-400 to-orange-500 h-2 rounded-full" style={{ width: (stats?.totalSales || 0) > 0 ? '100%' : '0%' }}></div>
                </div>
                {(stats?.totalSales || 0) === 0 && (
                  <div className="text-xs text-gray-400 mt-1">¡Tu primera venta será épica!</div>
                )}
              </div>
              
              {/* Growth Journey */}
              <div className="bg-gradient-to-r from-green-600/20 to-emerald-600/20 rounded-xl p-3 border border-green-500/30">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-green-400 font-medium">📈 Mi Inventario</span>
                  <span className="text-xs text-gray-400">{(stats?.totalProducts || 0) > 0 ? 'Activo' : 'Por comenzar'}</span>
                </div>
                <div className="text-white font-medium">Productos Creados</div>
                <div className="text-2xl font-bold text-white mt-1">{stats?.totalProducts || 0}</div>
                <div className="text-xs text-gray-400 mt-1">
                  {(stats?.totalProducts || 0) === 0 ? '¡Agrega tu primer producto!' : 
                   (stats?.totalProducts || 0) === 1 ? '¡Gran comienzo! Sigue agregando más' :
                   '¡Excelente catálogo en crecimiento!'}
                </div>
              </div>
              
              {/* Next Goal */}
              <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-xl p-3 border border-blue-500/30">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-blue-400 font-medium">🎯 {(stats?.totalOrders || 0) === 0 ? 'Próxima Meta' : 'Pedidos Exitosos'}</span>
                  <span className="text-xs text-gray-400">{(stats?.totalOrders || 0) === 0 ? 'Motivación' : 'Logrado'}</span>
                </div>
                <div className="text-white font-medium">
                  {(stats?.totalOrders || 0) === 0 ? 'Primera Venta' : 'Total de Pedidos'}
                </div>
                <div className="text-sm text-blue-200 mt-1">
                  {(stats?.totalOrders || 0) === 0 ? 'Tu primer cliente está esperando' : 
                   `¡${stats?.totalOrders || 0} ${(stats?.totalOrders || 0) === 1 ? 'pedido completado' : 'pedidos completados'}!`}
                </div>
              </div>
            </div>
          </div>
        </div>


        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {(stats?.totalProducts || 0) > 0 ? (
            <Link href="/store/mitienda" target="_blank" className="bg-gradient-to-r from-green-600 to-emerald-600 p-6 rounded-xl text-white hover:from-green-700 hover:to-emerald-700 transition-all duration-300">
              <h3 className="text-lg font-semibold mb-2 flex items-center">
                <ShoppingBag className="w-5 h-5 mr-2" />
                Ver Mi Tienda
              </h3>
              <p className="text-white/80 text-sm">Visita tu tienda pública</p>
            </Link>
          ) : (
            <div className="bg-gradient-to-r from-gray-600/50 to-gray-700/50 p-6 rounded-xl text-white border-2 border-dashed border-gray-500">
              <h3 className="text-lg font-semibold mb-2 flex items-center">
                <Package className="w-5 h-5 mr-2" />
                Crear Mi Tienda
              </h3>
              <p className="text-gray-400 text-sm">Agrega productos para activar tu tienda</p>
            </div>
          )}
          <Link href="/dashboard/products" className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 rounded-xl text-white hover:from-blue-700 hover:to-purple-700 transition-all duration-300">
            <h3 className="text-lg font-semibold mb-2 flex items-center">
              <Package className="w-5 h-5 mr-2" />
              Productos
            </h3>
            <p className="text-blue-100 mb-4">Gestiona tu inventario</p>
            <span className="text-sm">Gestionar productos →</span>
          </Link>

          <Link href="/dashboard/orders" className="bg-gradient-to-r from-green-600 to-emerald-600 p-6 rounded-xl text-white hover:from-green-700 hover:to-emerald-700 transition-all duration-300">
            <h3 className="text-lg font-semibold mb-2 flex items-center">
              <ShoppingCart className="w-5 h-5 mr-2" />
              Pedidos
            </h3>
            <p className="text-green-100 mb-4">Revisa las ventas</p>
            <span className="text-sm">Ver pedidos →</span>
          </Link>

          <Link href="/dashboard/store" className="bg-gradient-to-r from-orange-600 to-red-600 p-6 rounded-xl text-white hover:from-orange-700 hover:to-red-700 transition-all duration-300">
            <h3 className="text-lg font-semibold mb-2 flex items-center">
              <Users className="w-5 h-5 mr-2" />
              Configuración
            </h3>
            <p className="text-orange-100 mb-4">Personaliza tu tienda</p>
            <span className="text-sm">Configurar tienda →</span>
          </Link>

          <Link href="/dashboard/editor" className="bg-gradient-to-r from-purple-600 to-pink-600 p-6 rounded-xl text-white hover:from-purple-700 hover:to-pink-700 transition-all duration-300">
            <h3 className="text-lg font-semibold mb-2 flex items-center">
              <Eye className="w-5 h-5 mr-2" />
              Editor Visual
            </h3>
            <p className="text-purple-100 mb-4">Diseña páginas</p>
            <span className="text-sm">Abrir editor →</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
