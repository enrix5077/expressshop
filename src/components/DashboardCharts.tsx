'use client'

import { useState, useEffect } from 'react'
import { 
  TrendingUp, 
  TrendingDown,
  DollarSign,
  ShoppingCart,
  Users,
  Package,
  Eye,
  Target,
  Activity
} from 'lucide-react'

interface ChartData {
  salesByDay: Array<{ day: string; sales: number; orders: number }>
  salesByCategory: Array<{ category: string; value: number; percentage: number }>
  topProducts: Array<{ name: string; sales: number; revenue: number }>
  customerGrowth: Array<{ month: string; new: number; returning: number }>
  conversionRate: { rate: number; change: number }
  averageOrderValue: { value: number; change: number }
}

export default function DashboardCharts() {
  const [data, setData] = useState<ChartData | null>(null)
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d'>('7d')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simular carga de datos
    const loadChartData = async () => {
      setLoading(true)
      await new Promise(resolve => setTimeout(resolve, 800))
      
      setData({
        salesByDay: [
          { day: 'Lun', sales: 2400, orders: 12 },
          { day: 'Mar', sales: 3200, orders: 18 },
          { day: 'Mie', sales: 2800, orders: 15 },
          { day: 'Jue', sales: 3600, orders: 20 },
          { day: 'Vie', sales: 4200, orders: 25 },
          { day: 'Sab', sales: 5100, orders: 32 },
          { day: 'Dom', sales: 4500, orders: 28 }
        ],
        salesByCategory: [
          { category: 'Electrónica', value: 8500, percentage: 35 },
          { category: 'Ropa', value: 6200, percentage: 25 },
          { category: 'Hogar', value: 4800, percentage: 20 },
          { category: 'Deportes', value: 3100, percentage: 13 },
          { category: 'Otros', value: 1700, percentage: 7 }
        ],
        topProducts: [
          { name: 'iPhone 15 Pro', sales: 45, revenue: 45000 },
          { name: 'Samsung Galaxy S24', sales: 38, revenue: 34200 },
          { name: 'MacBook Air M3', sales: 22, revenue: 26400 },
          { name: 'iPad Pro', sales: 31, revenue: 24800 },
          { name: 'AirPods Pro', sales: 67, revenue: 16750 }
        ],
        customerGrowth: [
          { month: 'Ene', new: 120, returning: 80 },
          { month: 'Feb', new: 145, returning: 95 },
          { month: 'Mar', new: 180, returning: 120 },
          { month: 'Abr', new: 210, returning: 150 }
        ],
        conversionRate: { rate: 3.8, change: 0.5 },
        averageOrderValue: { value: 156.50, change: 12.3 }
      })
      
      setLoading(false)
    }

    loadChartData()
  }, [timeRange])

  if (loading) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 animate-pulse">
            <div className="h-8 bg-gray-700 rounded w-1/3 mb-4"></div>
            <div className="h-64 bg-gray-700 rounded"></div>
          </div>
        ))}
      </div>
    )
  }

  const maxSales = Math.max(...(data?.salesByDay.map(d => d.sales) || []))
  const maxOrders = Math.max(...(data?.salesByDay.map(d => d.orders) || []))

  return (
    <div className="space-y-6">
      {/* Time Range Selector */}
      <div className="flex justify-end">
        <div className="bg-white/10 rounded-xl p-1 flex space-x-1">
          <button
            onClick={() => setTimeRange('7d')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              timeRange === '7d' 
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white' 
                : 'text-gray-400 hover:text-white'
            }`}
          >
            7 días
          </button>
          <button
            onClick={() => setTimeRange('30d')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              timeRange === '30d' 
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white' 
                : 'text-gray-400 hover:text-white'
            }`}
          >
            30 días
          </button>
          <button
            onClick={() => setTimeRange('90d')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              timeRange === '90d' 
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white' 
                : 'text-gray-400 hover:text-white'
            }`}
          >
            90 días
          </button>
        </div>
      </div>

      {/* Main Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales & Orders Chart */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-white flex items-center">
              <Activity className="w-5 h-5 mr-2" />
              Ventas y Pedidos
            </h3>
            <div className="flex items-center space-x-4 text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <span className="text-gray-400">Ventas</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                <span className="text-gray-400">Pedidos</span>
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            {data?.salesByDay.map((item, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400 w-12">{item.day}</span>
                  <div className="flex-1 mx-4">
                    <div className="relative">
                      {/* Sales Bar */}
                      <div className="h-6 bg-gray-700 rounded-lg overflow-hidden">
                        <div 
                          className="h-3 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg transition-all duration-1000"
                          style={{ width: `${(item.sales / maxSales) * 100}%` }}
                        />
                      </div>
                      {/* Orders Bar */}
                      <div className="h-6 bg-gray-700 rounded-lg overflow-hidden -mt-3">
                        <div 
                          className="h-3 bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg transition-all duration-1000 opacity-70"
                          style={{ width: `${(item.orders / maxOrders) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-white font-medium">${item.sales}</div>
                    <div className="text-gray-500 text-xs">{item.orders} pedidos</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Category Distribution */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-white flex items-center">
              <Target className="w-5 h-5 mr-2" />
              Ventas por Categoría
            </h3>
            <div className="text-green-400 text-sm flex items-center">
              <TrendingUp className="w-4 h-4 mr-1" />
              +15.3%
            </div>
          </div>
          
          <div className="space-y-4">
            {data?.salesByCategory.map((item, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-300 text-sm">{item.category}</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-white font-medium">${item.value.toLocaleString()}</span>
                    <span className="text-gray-500 text-xs">({item.percentage}%)</span>
                  </div>
                </div>
                <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-1000 ${
                      index === 0 ? 'bg-gradient-to-r from-green-500 to-emerald-600' :
                      index === 1 ? 'bg-gradient-to-r from-blue-500 to-purple-600' :
                      index === 2 ? 'bg-gradient-to-r from-orange-500 to-red-600' :
                      index === 3 ? 'bg-gradient-to-r from-purple-500 to-pink-600' :
                      'bg-gradient-to-r from-gray-500 to-gray-600'
                    }`}
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Total */}
          <div className="mt-6 pt-4 border-t border-gray-700">
            <div className="flex justify-between items-center">
              <span className="text-gray-400">Total</span>
              <span className="text-2xl font-bold text-white">
                ${data?.salesByCategory.reduce((sum, item) => sum + item.value, 0).toLocaleString()}
              </span>
            </div>
          </div>
        </div>

        {/* Top Products */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-white flex items-center">
              <Package className="w-5 h-5 mr-2" />
              Productos Más Vendidos
            </h3>
            <a href="/dashboard/products" className="text-blue-400 hover:text-blue-300 text-sm">
              Ver todos →
            </a>
          </div>
          
          <div className="space-y-3">
            {data?.topProducts.map((product, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-800/30 rounded-xl hover:bg-gray-800/50 transition-colors">
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-white ${
                    index === 0 ? 'bg-gradient-to-r from-yellow-500 to-orange-600' :
                    index === 1 ? 'bg-gradient-to-r from-gray-400 to-gray-600' :
                    index === 2 ? 'bg-gradient-to-r from-orange-600 to-red-700' :
                    'bg-gray-700'
                  }`}>
                    {index + 1}
                  </div>
                  <div>
                    <div className="text-white font-medium">{product.name}</div>
                    <div className="text-gray-500 text-xs">{product.sales} ventas</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-white font-semibold">${product.revenue.toLocaleString()}</div>
                  <div className="text-gray-500 text-xs">Revenue</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Customer Growth */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-white flex items-center">
              <Users className="w-5 h-5 mr-2" />
              Crecimiento de Clientes
            </h3>
            <div className="flex items-center space-x-4 text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-gray-400">Nuevos</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <span className="text-gray-400">Recurrentes</span>
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            {data?.customerGrowth.map((item, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-400 text-sm w-12">{item.month}</span>
                  <div className="flex-1 mx-4">
                    <div className="flex space-x-2">
                      <div className="flex-1 h-8 bg-gray-700 rounded-lg overflow-hidden flex items-center">
                        <div 
                          className="h-full bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg transition-all duration-1000"
                          style={{ width: `${(item.new / (item.new + item.returning)) * 100}%` }}
                        />
                      </div>
                      <div className="flex-1 h-8 bg-gray-700 rounded-lg overflow-hidden flex items-center">
                        <div 
                          className="h-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg transition-all duration-1000"
                          style={{ width: `${(item.returning / (item.new + item.returning)) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-white font-medium">{item.new + item.returning}</div>
                    <div className="text-gray-500 text-xs">Total</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* KPIs */}
          <div className="grid grid-cols-2 gap-4 mt-6 pt-4 border-t border-gray-700">
            <div className="bg-gradient-to-r from-green-600/20 to-emerald-600/20 rounded-xl p-3">
              <div className="flex items-center justify-between mb-1">
                <span className="text-gray-400 text-xs">Tasa de Conversión</span>
                <span className={`text-xs flex items-center ${data!.conversionRate.change > 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {data!.conversionRate.change > 0 ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
                  {Math.abs(data!.conversionRate.change)}%
                </span>
              </div>
              <div className="text-2xl font-bold text-white">{data?.conversionRate.rate}%</div>
            </div>
            <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-xl p-3">
              <div className="flex items-center justify-between mb-1">
                <span className="text-gray-400 text-xs">Valor Promedio</span>
                <span className={`text-xs flex items-center ${data!.averageOrderValue.change > 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {data!.averageOrderValue.change > 0 ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
                  {Math.abs(data!.averageOrderValue.change)}%
                </span>
              </div>
              <div className="text-2xl font-bold text-white">${data?.averageOrderValue.value}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
