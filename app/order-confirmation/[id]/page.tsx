"use client"

import { useEffect, useState } from "react"
import { getOrderById } from "@/lib/orders"
import Link from "next/link"
import { CheckCircle, Package } from "lucide-react"

export default function OrderConfirmation({ params }: { params: { id: string } }) {
  const [order, setOrder] = useState<any>(null)

  useEffect(() => {
    const orderData = getOrderById(params.id)
    setOrder(orderData)
  }, [params.id])

  if (!order) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Order not found</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-2xl mx-auto">
        {/* Success Message */}
        <div className="text-center mb-12">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h1 className="text-4xl font-bold text-foreground mb-2">Order Confirmed!</h1>
          <p className="text-muted-foreground text-lg">Thank you for your purchase</p>
        </div>

        {/* Order Details */}
        <div className="bg-card rounded-lg border border-border p-8 mb-8">
          <div className="grid grid-cols-2 gap-8 mb-8 pb-8 border-b border-border">
            <div>
              <p className="text-muted-foreground text-sm mb-1">Order Number</p>
              <p className="text-2xl font-bold text-foreground">{order.id}</p>
            </div>
            <div>
              <p className="text-muted-foreground text-sm mb-1">Order Date</p>
              <p className="text-lg text-foreground">{new Date(order.createdAt).toLocaleDateString()}</p>
            </div>
          </div>

          {/* Shipping Address */}
          <div className="mb-8 pb-8 border-b border-border">
            <h2 className="font-semibold text-foreground mb-4 flex items-center gap-2">
              <Package size={20} /> Shipping Address
            </h2>
            <p className="text-foreground">{order.shippingAddress}</p>
            <p className="text-foreground">{order.email}</p>
          </div>

          {/* Order Items */}
          <div className="mb-8 pb-8 border-b border-border">
            <h2 className="font-semibold text-foreground mb-4">Order Items</h2>
            <div className="space-y-4">
              {order.items.map((item: any) => (
                <div key={item.product.id} className="flex justify-between text-foreground">
                  <span>
                    {item.product.name} x{item.quantity}
                  </span>
                  <span>${(item.product.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Total */}
          <div className="flex justify-between text-xl font-bold text-foreground mb-8">
            <span>Total:</span>
            <span>${order.total.toFixed(2)}</span>
          </div>

          {/* Status */}
          <div className="bg-primary/10 text-primary p-4 rounded-lg text-center font-semibold">
            Status: {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-4 justify-center">
          <Link
            href="/orders"
            className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition"
          >
            View All Orders
          </Link>
          <Link
            href="/shop"
            className="border-2 border-primary text-primary px-6 py-3 rounded-lg font-semibold hover:bg-primary/10 transition"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  )
}
