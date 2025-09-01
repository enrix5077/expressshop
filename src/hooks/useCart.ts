import { useState, useEffect } from 'react'

export interface CartItem {
  id: string
  name: string
  price: number
  image_url: string
  quantity: number
}

export interface Cart {
  items: CartItem[]
  total: number
  count: number
}

export const useCart = () => {
  const [cart, setCart] = useState<Cart>({
    items: [],
    total: 0,
    count: 0
  })

  // Cargar carrito del localStorage al iniciar
  useEffect(() => {
    const savedCart = localStorage.getItem('expressshop_cart')
    if (savedCart) {
      const parsedCart = JSON.parse(savedCart)
      setCart(parsedCart)
    }
  }, [])

  // Guardar carrito en localStorage cuando cambie
  useEffect(() => {
    localStorage.setItem('expressshop_cart', JSON.stringify(cart))
  }, [cart])

  const calculateTotals = (items: CartItem[]) => {
    const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
    const count = items.reduce((sum, item) => sum + item.quantity, 0)
    return { total, count }
  }

  const addToCart = (product: { id: string; name: string; price: number; image_url: string }) => {
    setCart(prevCart => {
      const existingItem = prevCart.items.find(item => item.id === product.id)
      
      let newItems: CartItem[]
      if (existingItem) {
        newItems = prevCart.items.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      } else {
        newItems = [...prevCart.items, { ...product, quantity: 1 }]
      }

      const { total, count } = calculateTotals(newItems)
      return { items: newItems, total, count }
    })
  }

  const removeFromCart = (productId: string) => {
    setCart(prevCart => {
      const newItems = prevCart.items.filter(item => item.id !== productId)
      const { total, count } = calculateTotals(newItems)
      return { items: newItems, total, count }
    })
  }

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId)
      return
    }

    setCart(prevCart => {
      const newItems = prevCart.items.map(item =>
        item.id === productId ? { ...item, quantity } : item
      )
      const { total, count } = calculateTotals(newItems)
      return { items: newItems, total, count }
    })
  }

  const clearCart = () => {
    setCart({ items: [], total: 0, count: 0 })
  }

  const getItemQuantity = (productId: string) => {
    const item = cart.items.find(item => item.id === productId)
    return item?.quantity || 0
  }

  return {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getItemQuantity
  }
}
