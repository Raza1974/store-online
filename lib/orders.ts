import type { Order, CartItem } from "./types"

const ORDERS_KEY = "store_orders"

export const createOrder = (
  userId: string,
  items: CartItem[],
  total: number,
  shippingAddress: string,
  email: string,
): Order => {
  const orders = getOrders()
  const newOrder: Order = {
    id: Date.now().toString(),
    userId,
    items,
    total,
    status: "pending",
    createdAt: new Date().toISOString(),
    shippingAddress,
    email,
  }

  orders.push(newOrder)
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders))
  return newOrder
}

export const getOrders = (): Order[] => {
  if (typeof window === "undefined") return []
  const data = localStorage.getItem(ORDERS_KEY)
  return data ? JSON.parse(data) : []
}

export const getUserOrders = (userId: string): Order[] => {
  return getOrders().filter((order) => order.userId === userId)
}

export const getOrderById = (id: string): Order | undefined => {
  return getOrders().find((order) => order.id === id)
}

export const updateOrderStatus = (id: string, status: Order["status"]) => {
  const orders = getOrders()
  const order = orders.find((o) => o.id === id)
  if (order) {
    order.status = status
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders))
  }
}
