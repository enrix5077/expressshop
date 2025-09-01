'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'

interface Order {
  id: string
  customer_name: string
  customer_phone: string
  customer_email?: string
  shipping_address?: string
  delivery_address?: string
  total_amount: number
  total: number
  status: string
  payment_method: string
  payment_status?: string
  delivery_method?: string
  notes?: string
  created_at: string
  date?: string
}

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadOrders()
  }, [])

  const loadOrders = async () => {
    try {
      // Obtener el usuario actual
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        console.error('Usuario no autenticado')
        setLoading(false)
        return
      }

      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .eq('store_id', user.id)
        .order('created_at', { ascending: false })

      if (error) throw error
      setOrders(data || [])
    } catch (error) {
      console.error('Error cargando órdenes:', error)
    } finally {
      setLoading(false)
    }
  }
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const updateOrderStatus = (orderId: string, newStatus: string) => {
    setOrders(prev => prev.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    ))
  }

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.customer_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.customer_phone.includes(searchTerm)
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const stats = {
    total: orders.length,
    pending: orders.filter(o => o.status === 'pending').length,
    revenue: orders.filter(o => o.payment_status === 'paid').reduce((sum, o) => sum + o.total, 0),
    today: orders.filter(o => o.date === 'Hoy').length
  }

  return (
    <div style={{ 
      padding: '20px', 
      backgroundColor: '#111827',
      minHeight: '100vh',
      color: 'white',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      {/* Header */}
      <div style={{ marginBottom: '30px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '8px' }}>
          <h1 style={{ fontSize: '32px', fontWeight: 'bold', margin: 0 }}>
            📋 Gestión de Pedidos
          </h1>
          <span style={{ 
            padding: '6px 12px', 
            backgroundColor: 'rgba(59, 130, 246, 0.2)', 
            color: '#60a5fa', 
            borderRadius: '20px', 
            fontSize: '12px',
            fontWeight: '600'
          }}>
            ✨ Demo
          </span>
        </div>
        <p style={{ color: '#9ca3af', fontSize: '16px', margin: 0 }}>
          Administra los pedidos de tu tienda de forma fácil e intuitiva
        </p>
      </div>

      {/* Stats Cards */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
        gap: '20px',
        marginBottom: '30px'
      }}>
        <div style={{ 
          background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.15), rgba(147, 51, 234, 0.15))', 
          border: '1px solid rgba(59, 130, 246, 0.3)',
          borderRadius: '16px', 
          padding: '20px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '32px', marginBottom: '8px' }}>📦</div>
          <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{stats.total}</div>
          <div style={{ color: '#9ca3af', fontSize: '14px' }}>Total Pedidos</div>
        </div>

        <div style={{ 
          background: 'linear-gradient(135deg, rgba(251, 191, 36, 0.15), rgba(245, 158, 11, 0.15))', 
          border: '1px solid rgba(251, 191, 36, 0.3)',
          borderRadius: '16px', 
          padding: '20px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '32px', marginBottom: '8px' }}>⏰</div>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#fbbf24' }}>{stats.pending}</div>
          <div style={{ color: '#9ca3af', fontSize: '14px' }}>Pendientes</div>
        </div>

        <div style={{ 
          background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.15), rgba(5, 150, 105, 0.15))', 
          border: '1px solid rgba(16, 185, 129, 0.3)',
          borderRadius: '16px', 
          padding: '20px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '32px', marginBottom: '8px' }}>💰</div>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#10b981' }}>
            ${stats.revenue.toFixed(2)}
          </div>
          <div style={{ color: '#9ca3af', fontSize: '14px' }}>Ingresos</div>
        </div>

        <div style={{ 
          background: 'linear-gradient(135deg, rgba(147, 51, 234, 0.15), rgba(168, 85, 247, 0.15))', 
          border: '1px solid rgba(147, 51, 234, 0.3)',
          borderRadius: '16px', 
          padding: '20px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '32px', marginBottom: '8px' }}>📅</div>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#a855f7' }}>{stats.today}</div>
          <div style={{ color: '#9ca3af', fontSize: '14px' }}>Hoy</div>
        </div>
      </div>

      {/* Search and Filters */}
      <div style={{ display: 'flex', gap: '15px', marginBottom: '25px' }}>
        <input
          type="text"
          placeholder="🔍 Buscar cliente o teléfono..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            flex: 1,
            padding: '12px 16px',
            backgroundColor: '#374151',
            border: '1px solid #4b5563',
            borderRadius: '10px',
            color: 'white',
            fontSize: '14px'
          }}
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          style={{
            padding: '12px 16px',
            backgroundColor: '#374151',
            border: '1px solid #4b5563',
            borderRadius: '10px',
            color: 'white',
            fontSize: '14px'
          }}
        >
          <option value="all">Todos</option>
          <option value="pending">Pendientes</option>
          <option value="ready">Listos</option>
          <option value="delivered">Entregados</option>
        </select>
      </div>

      {/* Orders List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        {filteredOrders.map((order) => (
          <div 
            key={order.id}
            style={{ 
              background: 'rgba(31, 41, 55, 0.8)', 
              border: '1px solid #374151',
              borderRadius: '12px', 
              padding: '20px'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
              <div>
                <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '5px' }}>
                  {order.customer_name}
                </h3>
                <p style={{ color: '#9ca3af', fontSize: '14px', margin: 0 }}>
                  📞 {order.customer_phone}
                </p>
                <p style={{ color: '#9ca3af', fontSize: '14px', margin: 0 }}>
                  📧 {order.customer_email || 'No email'}
                </p>
                {order.delivery_address && (
                  <p style={{ color: '#9ca3af', fontSize: '14px', margin: 0 }}>
                    📍 {order.delivery_address}
                  </p>
                )}
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#10b981' }}>
                  ${order.total.toFixed(2)}
                </div>
                <div style={{ color: '#9ca3af', fontSize: '12px' }}>
                  {order.date}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '10px', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', gap: '8px' }}>
                <span style={{ 
                  padding: '4px 8px', 
                  backgroundColor: order.payment_method === 'yappy' ? '#10b981' : order.payment_method === 'nequi' ? '#3b82f6' : '#8b5cf6',
                  color: 'white', 
                  borderRadius: '6px', 
                  fontSize: '12px' 
                }}>
                  {order.payment_method === 'yappy' ? 'Yappy' : order.payment_method === 'nequi' ? 'Nequi' : 'Tarjeta'}
                </span>
                <span style={{ 
                  padding: '4px 8px', 
                  backgroundColor: order.delivery_method === 'delivery' ? '#3b82f6' : '#f59e0b',
                  color: 'white', 
                  borderRadius: '6px', 
                  fontSize: '12px' 
                }}>
                  {order.delivery_method === 'delivery' ? 'Delivery' : 'Retiro'}
                </span>
                <span style={{ 
                  padding: '4px 8px', 
                  backgroundColor: order.payment_status === 'paid' ? '#10b981' : '#fbbf24',
                  color: 'white', 
                  borderRadius: '6px', 
                  fontSize: '12px' 
                }}>
                  {order.payment_status === 'paid' ? 'Pagado' : 'Pendiente'}
                </span>
              </div>

              <select
                value={order.status}
                onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                style={{ 
                  padding: '8px 12px', 
                  backgroundColor: '#374151', 
                  color: 'white', 
                  border: '1px solid #4b5563', 
                  borderRadius: '8px',
                  fontSize: '14px'
                }}
              >
                <option value="pending">⏰ Pendiente</option>
                <option value="confirmed">✅ Confirmado</option>
                <option value="preparing">👨‍🍳 Preparando</option>
                <option value="ready">🎉 Listo</option>
                <option value="delivered">🚚 Entregado</option>
                <option value="cancelled">❌ Cancelado</option>
              </select>
            </div>

            {order.notes && (
              <div style={{ 
                marginTop: '12px',
                padding: '10px',
                backgroundColor: 'rgba(59, 130, 246, 0.1)',
                borderRadius: '8px',
                fontSize: '14px'
              }}>
                <strong>📝 Notas:</strong> {order.notes}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
